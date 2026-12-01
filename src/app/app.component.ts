import { Component, inject, OnInit } from '@angular/core';
import { JsonPipe } from '@angular/common';
import { FormControl, FormGroup, FormGroupDirective, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterOutlet } from '@angular/router';
import { CatalogoService } from './services/games.service';
import { Videojuego } from './models/game';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ReactiveFormsModule, JsonPipe],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent implements OnInit {
  title = 'proj-game';

  private catalogoService = inject(CatalogoService);
  videojuegos: Videojuego[] = [];
  videojuegoSeleccionado: Videojuego | null = null;
  generoSeleccionado = '';
  plataformaSeleccionada = '';
  paginaActual = 1;
  elementosPorPagina = 5;
  totalVideojuegos = 0;
  totalPaginas = 0;

  // Fuente de verdad del formulario: el FormGroup (antes, el objeto `videojuego` + ngModel)
  formularioVideojuego = new FormGroup({
    title: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(3), Validators.maxLength(40)]
    }),
    genre: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required]
    }),
    platform: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required]
    }),
    price: new FormControl(0, {
      nonNullable: true,
      validators: [Validators.required, Validators.min(0.01), Validators.max(100)]
    }),
    stock: new FormControl(0, {
      nonNullable: true,
      validators: [Validators.required, Validators.min(0), Validators.max(999), Validators.pattern(/^\d+$/)]
    })
  });

  idEdicion: number | null = null;
  mensajeGuardado = '';
  mensajeError = '';

  ngOnInit(): void {
    this.cargarVideojuegos();
  }

  buscarVideojuegoPorId(id: string): void {
    this.catalogoService.obtenerVideojuegoPorId(Number(id)).subscribe(videojuego => {
      this.videojuegoSeleccionado = videojuego;
    });
  }

  cargarVideojuegos(): void {
    this.catalogoService.obtenerVideojuegos(this.paginaActual, this.elementosPorPagina, this.generoSeleccionado, this.plataformaSeleccionada).subscribe(respuesta => {
      this.videojuegos = respuesta.body ?? [];
      this.totalVideojuegos = Number(respuesta.headers.get('X-Total-Count') ?? 0);
      this.totalPaginas = Math.ceil(this.totalVideojuegos / this.elementosPorPagina);
    });
  }

  irAPaginaAnterior(): void {
    if (this.paginaActual > 1) {
      this.paginaActual--;
      this.cargarVideojuegos();
    }
  }

  irAPaginaSiguiente(): void {
    if (this.paginaActual < this.totalPaginas) {
      this.paginaActual++;
      this.cargarVideojuegos();
    }
  }

  cambiarGenero(genero: string): void {
    this.generoSeleccionado = genero;
    this.paginaActual = 1;
    this.cargarVideojuegos();
  }

  cambiarPlataforma(plataforma: string): void {
    this.plataformaSeleccionada = plataforma;
    this.paginaActual = 1;
    this.cargarVideojuegos();
  }

  cambiarElementosPorPagina(limite: string): void {
    this.elementosPorPagina = Number(limite);
    this.paginaActual = 1;
    this.cargarVideojuegos();
  }

  buscarPorTitulo(titulo: string): void {
    this.catalogoService.buscarVideojuegosPorTitulo(titulo).subscribe(videojuegos => {
      this.videojuegos = videojuegos;
    });
  }

  filtrarPorPrecio(minimo: string, maximo: string): void {
    this.catalogoService.obtenerVideojuegosPorPrecio(minimo, maximo).subscribe(videojuegos => {
      this.videojuegos = videojuegos;
    });
  }

  guardarVideojuego(formulario: FormGroupDirective): void {
    this.formularioVideojuego.markAllAsTouched();

    if (this.formularioVideojuego.invalid) {
      return; // no se contacta con JSON Server
    }

    const datos = this.formularioVideojuego.getRawValue();
    const esEdicion = this.idEdicion !== null;
    const peticion = esEdicion
      ? this.catalogoService.actualizarVideojuego({ ...datos, id: this.idEdicion! })
      : this.catalogoService.crearVideojuego(datos);

    peticion.subscribe({
      next: guardado => {
        this.mensajeError = '';
        this.mensajeGuardado = esEdicion
          ? `«${guardado.title}» se ha actualizado correctamente.`
          : `«${guardado.title}» se ha creado con el id ${guardado.id}.`;
        this.cargarVideojuegos();
        this.idEdicion = null;
        formulario.resetForm(); // restaura valores iniciales, estados y submitted
      },
      error: () => {
        // Se conservan los valores y el estado del formulario
        this.mensajeGuardado = '';
        this.mensajeError = 'No se ha podido guardar el videojuego. Comprueba que JSON Server está en marcha.';
      }
    });
  }

  editarVideojuego(videojuego: Videojuego): void {
    this.mensajeGuardado = '';
    this.mensajeError = '';
    this.idEdicion = videojuego.id ?? null;
    this.formularioVideojuego.patchValue(videojuego);
  }

  limpiar(formulario: FormGroupDirective): void {
    this.mensajeGuardado = '';
    this.mensajeError = '';
    this.idEdicion = null;
    formulario.resetForm(); // limpia controles y submitted
  }
}
