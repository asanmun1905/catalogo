import { AsyncPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs';

@Component({
  selector: 'app-detalle-material',
  imports: [RouterLink, AsyncPipe],
  templateUrl: './detalle-material.component.html',
  styleUrl: './detalle-material.component.css'
})
export class DetalleMaterialComponent {
  private route = inject(ActivatedRoute);

  // Parámetro de ruta: paramMap (observable, reacciona si el componente se reutiliza)
  readonly id$ = this.route.paramMap.pipe(
    map(params => params.get('id'))
  );

  // Parámetro de consulta: queryParamMap
  readonly origen$ = this.route.queryParamMap.pipe(
    map(params => params.get('origen') ?? 'ninguno')
  );
}
