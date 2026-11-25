import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { SobreComponent } from './sobre/sobre.component';
import { FormUserComponent } from './form-user/form-user.component';

export const routes: Routes = [
  { path: '', component: HomeComponent, title: 'Home | Lab 1 – Angular' },
  { path: 'sobre', component: SobreComponent, title: 'Sobre | Lab 1 – Angular' },
  { path: 'form', component: FormUserComponent, title: 'Form | Lab 2 – Angular' },
  { path: '**', redirectTo: '' },
];
