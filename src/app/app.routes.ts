import { Routes } from '@angular/router';

// Vistas Públicas
import { HomeComponent } from './features/home/home.component';
import { LoginComponent } from './features/auth/login/login.component';
import { RegisterComponent } from './features/auth/register/register.component';

// Vistas de Estudiante
import { EstudianteDashboardComponent } from './features/estudiante/dashboard/dashboard.component';
import { NuevaSolicitudComponent } from './features/estudiante/nueva-solicitud/nueva-solicitud.component';
import { EditarSolicitudComponent } from './features/estudiante/editar-solicitud/editar-solicitud.component';
import { PostulacionAsesorComponent } from './features/estudiante/postulacion-asesor/postulacion-asesor.component'; // <--- NUEVO IMPORT

// Vistas del Administrador
import { AdminDashboardComponent } from './features/admin/dashboard/dashboard.component';

// Vistas del Asesor
import { AsesorDashboardComponent } from './features/asesor/dashboard/dashboard.component';

// Seguridad
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  // --- 1. RUTAS PÚBLICAS ---
  { path: '', component: HomeComponent },             // Home (Landing Page)
  { path: 'login', component: LoginComponent },       // Iniciar Sesión
  { path: 'register', component: RegisterComponent }, // Registro

  // --- 2. RUTAS DE ESTUDIANTE (Protegidas) ---
  { 
    path: 'estudiante', 
    canActivate: [authGuard],        // Solo usuarios logueados
    data: { role: 'Estudiante' },    // Solo rol 'Estudiante'
    children: [
      { path: '', component: EstudianteDashboardComponent },       // Dashboard Principal
      { path: 'nueva', component: NuevaSolicitudComponent },       // Crear Solicitud
      { path: 'editar/:id', component: EditarSolicitudComponent }, // Editar Solicitud
      { path: 'postulacion', component: PostulacionAsesorComponent } // <--- NUEVA RUTA: Quiero ser Asesor
    ]
  },

  // --- 3. RUTA DE ADMIN (Protegida) ---
  { 
    path: 'admin', 
    canActivate: [authGuard],
    data: { role: 'Admin' }, // ¡IMPORTANTE! Solo rol Admin
    children: [
      { path: '', component: AdminDashboardComponent }
    ]
  },

  // --- 4. RUTA DE ASESOR (Protegida) ---
  { 
    path: 'asesor', 
    canActivate: [authGuard],
    data: { role: 'Asesor' }, // Solo rol Asesor
    children: [
      { path: '', component: AsesorDashboardComponent }
    ]
  },

  // --- 5. RUTAS NO ENCONTRADAS (Fallback) ---
  { path: '**', redirectTo: '' } // Cualquier ruta rara redirige al Home
];