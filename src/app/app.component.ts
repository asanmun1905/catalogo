import { Component, inject, OnInit } from '@angular/core';
import { JsonPipe } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { RouterOutlet } from '@angular/router';
import { CatalogoService } from './services/games.service';
import { Videojuego } from './models/game';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FormsModule, JsonPipe],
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

  videojuego: Videojuego = this.crearVideojuegoVacio();
  mensajeGuardado = '';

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

  guardarVideojuego(formulario: NgForm): void {
    if (formulario.invalid) {
      return;
    }

    const esEdicion = !!this.videojuego.id;
    const peticion = esEdicion
      ? this.catalogoService.actualizarVideojuego(this.videojuego)
      : this.catalogoService.crearVideojuego(this.videojuego);

    peticion.subscribe(guardado => {
      this.mensajeGuardado = esEdicion
        ? `«${guardado.title}» se ha actualizado correctamente.`
        : `«${guardado.title}» se ha creado con el id ${guardado.id}.`;
      this.cargarVideojuegos();
      this.reiniciarFormulario(formulario);
    });
  }

  editarVideojuego(videojuego: Videojuego): void {
    this.mensajeGuardado = '';
    this.videojuego = { ...videojuego };
  }

  cancelarEdicion(formulario: NgForm): void {
    this.mensajeGuardado = '';
    this.reiniciarFormulario(formulario);
  }

  private reiniciarFormulario(formulario: NgForm): void {
    this.videojuego = this.crearVideojuegoVacio();
    formulario.resetForm(this.crearVideojuegoVacio());
  }

  private crearVideojuegoVacio(): Videojuego {
    return {
      title: '',
      genre: '',
      platform: '',
      price: 0,
      stock: 0
    };
  }
}
