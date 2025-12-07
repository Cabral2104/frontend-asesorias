import { Routes } from '@angular/router';
import { HomeComponent } from './features/home/home.component';
import { LoginComponent } from './features/auth/login/login.component';
import { RegisterComponent } from './features/auth/register/register.component';

export const routes: Routes = [
  { path: '', component: HomeComponent }, // Ahora el Home es la raíz
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  // Aquí pondremos los dashboards protegidos pronto
];