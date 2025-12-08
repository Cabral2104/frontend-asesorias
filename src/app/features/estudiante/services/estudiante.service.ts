import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { AuthService } from '../../../core/services/auth.service';

// Interfaz para Crear/Editar Solicitudes
export interface SolicitudCreate {
  materia: string;
  tema: string;
  descripcion: string;
  fecha_limite: string;
  archivo_url?: string;
}

// Interfaz para Postularse como Asesor (NUEVO)
export interface PostulacionCreate {
  nivel_estudios: string;
  institucion: string;
  especialidad: string;
  experiencia: string;
  documento_url: string;
}

@Injectable({
  providedIn: 'root'
})
export class EstudianteService {
  private apiUrl = 'http://localhost:8000/estudiantes';

  constructor(private http: HttpClient, private auth: AuthService) {}

  // Helper privado para obtener el email del usuario actual
  private get userEmail(): string {
    return this.auth.currentUserValue?.email || '';
  }

  // --- SOLICITUDES DE ASESORÍA ---

  // 1. Crear nueva solicitud
  crearSolicitud(datos: SolicitudCreate): Observable<any> {
    const email = this.userEmail;
    return this.http.post(`${this.apiUrl}/solicitudes?email_user=${email}`, datos);
  }

  // 2. Listar mis solicitudes
  misSolicitudes(): Observable<any[]> {
    const email = this.userEmail;
    return this.http.get<any[]>(`${this.apiUrl}/mis-solicitudes?email_user=${email}`);
  }

  // 3. Cancelar solicitud (Eliminar lógicamente)
  cancelarSolicitud(id: number): Observable<any> {
    const email = this.userEmail;
    return this.http.put(`${this.apiUrl}/solicitudes/${id}/cancelar?email_user=${email}`, {});
  }

  // 4. Obtener una solicitud por ID (Para llenar el formulario de edición)
  getSolicitudPorId(id: number): Observable<any> {
    return this.misSolicitudes().pipe(
      map((todas: any[]) => todas.find(s => s.id == id))
    );
  }

  // 5. Editar solicitud
  editarSolicitud(id: number, datos: SolicitudCreate): Observable<any> {
    const email = this.userEmail;
    return this.http.put(`${this.apiUrl}/solicitudes/${id}?email_user=${email}`, datos);
  }

  // --- POSTULACIÓN PARA SER ASESOR ---

  // 6. Enviar formulario para ser Asesor (NUEVO)
  solicitarSerAsesor(datos: PostulacionCreate): Observable<any> {
    const email = this.userEmail;
    return this.http.post(`${this.apiUrl}/postulacion?email_user=${email}`, datos);
  }

  // 7. Aceptar Oferta
  aceptarOferta(solicitudId: number, ofertaId: number): Observable<any> {
    const email = this.userEmail;
    return this.http.put(`${this.apiUrl}/solicitudes/${solicitudId}/ofertas/${ofertaId}/aceptar?email_user=${email}`, {});
  }

  // 8. Finalizar Asesoría
  finalizarSolicitud(id: number): Observable<any> {
    const email = this.userEmail;
    return this.http.put(`${this.apiUrl}/solicitudes/${id}/finalizar?email_user=${email}`, {});
  }
}