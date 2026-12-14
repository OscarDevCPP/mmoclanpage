import { Routes } from '@angular/router';
import { Home } from './home';
import { GUIDES } from './guide-catalog';

export const routes: Routes = [
  { path: '', component: Home, title: 'Black Talon [URSS] | Clan de PokeMMO', data: { description: 'Conoce Black Talon [URSS], un clan latinoamericano de PokeMMO que comparte actividades, conocimientos y recuerdos.' }, pathMatch: 'full' },
  ...GUIDES.map(guide => ({ path: guide.path.slice(1), title: `${guide.title} · El Compendio · Black Talon`, data: { description: 'description' in guide ? guide.description : guide.subtitle }, loadComponent: guide.loadComponent })),
  { path: 'compendio', title: 'El Compendio · Black Talon', data: { description: 'Explora las guías del Compendio de Black Talon para aprender y consultar recursos de PvP y PvE en PokeMMO.' }, loadComponent: () => import('./resources').then(m => m.Resources) },
  { path: 'recuerdos', title: 'Recuerdos · Black Talon', data: { description: 'Revive momentos compartidos por el clan Black Talon en su álbum de recuerdos de PokeMMO.' }, loadComponent: () => import('./memories').then(m => m.Memories) },
  { path: 'actividades', title: 'Actividades · Black Talon', data: { description: 'Conoce las misiones, sorteos, eventos semanales y la academia que comparte el clan Black Talon.' }, loadComponent: () => import('./activities').then(m => m.Activities) },
  { path: 'actividades/eventos-semanales', title: 'Eventos semanales · Black Talon', data: { description: 'Descubre los eventos semanales de Black Talon y el álbum de encuentros, participantes y ganadores.' }, loadComponent: () => import('./events').then(m => m.Events) },
  { path: 'actividades/sorteos', title: 'Sorteos · Black Talon', data: { description: 'Conoce cómo funcionan los sorteos de Black Talon, sus números, premios y apoyo a las actividades del clan.' }, loadComponent: () => import('./sorteos').then(m => m.Sorteos) },
  { path: 'actividades/red-wings-academy', title: 'Red Wings Academy · Black Talon', data: { description: 'Aprende cómo Red Wings Academy comparte clases gratuitas y conocimientos de PokeMMO entre miembros del clan.' }, loadComponent: () => import('./academy').then(m => m.Academy) },
  { path: 'actividades/misiones', title: 'Misiones · Black Talon', data: { description: 'Consulta cómo participar en las misiones semanales de Black Talon, entregar capturas y recibir recompensas.' }, loadComponent: () => import('./missions').then(m => m.Missions) },
];
