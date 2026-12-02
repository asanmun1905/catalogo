import { Routes } from '@angular/router';
import { InicioComponent } from './pages/inicio/inicio.component';
import { NoEncontradoComponent } from './pages/no-encontrado/no-encontrado.component';

export const routes: Routes = [
  // Redirecciones (siempre antes de la ruta comodín)
  { path: '', redirectTo: '/inicio', pathMatch: 'full' },
  { path: 'portal', redirectTo: '/aula', pathMatch: 'full' },
  { path: 'antiguo-material/:id', redirectTo: '/aula/materiales/:id', pathMatch: 'full' },

  // Páginas principales
  { path: 'inicio', component: InicioComponent },
  {
    path: 'ayuda',
    loadComponent: () =>
      import('./pages/ayuda/ayuda.component').then(m => m.AyudaComponent)
  },
  {
    path: 'aula',
    loadChildren: () =>
      import('./pages/aula/aula.routes').then(m => m.AULA_ROUTES)
  },
  {
    path: 'catalogo',
    loadComponent: () =>
      import('./pages/catalogo/catalogo.component').then(m => m.CatalogoComponent)
  },

  // Ruta comodín: siempre al final
  { path: '**', component: NoEncontradoComponent }
];
