import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { SobreComponent } from './sobre/sobre.component';
import { FormUserComponent } from './form-user/form-user.component';
import { UsersPageComponent } from './usuarios/users-page.component';
import { UsersPageIsoladaComponent } from './usuarios/users-page-isolada.component';

export const routes: Routes = [
  { path: '', component: HomeComponent, title: 'Home | Lab 1 – Angular' },
  { path: 'sobre', component: SobreComponent, title: 'Sobre | Lab 1 – Angular' },
  { path: 'form', component: FormUserComponent, title: 'Form | Lab 2 – Angular' },
  { path: 'usuarios', component: UsersPageComponent, title: 'Usuários | Lab 3 – Angular' },
  {
    path: 'usuarios-isolado',
    component: UsersPageIsoladaComponent,
    title: 'Usuários (isolado) | Lab 3 – Angular',
  },
  { path: '**', redirectTo: '' },
];
