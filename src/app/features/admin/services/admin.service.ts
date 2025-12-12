import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http'; // <--- Importar HttpParams
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AdminService {
  private apiUrl = 'http://localhost:8000/admin';

  constructor(private http: HttpClient) {}

  // ------------------------------------------------------------
  // MÉTODOS EXISTENTES (Gestión de Asesores)
  // ------------------------------------------------------------

  getPostulacionesPendientes(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/postulaciones`);
  }

  resolverPostulacion(id: number, aprobada: boolean): Observable<any> {
    // Es más limpio usar params, pero tu forma anterior también funciona.
    // Aquí uso params para evitar errores de string en la URL.
    const params = new HttpParams().set('aprobada', aprobada.toString());
    return this.http.put(`${this.apiUrl}/postulaciones/${id}/resolver`, {}, { params });
  }

  // ------------------------------------------------------------
  // NUEVOS MÉTODOS (Dashboard y Tabla Paginada)
  // ------------------------------------------------------------

  // 1. Estadísticas para las tarjetas (KPIs)
  getStats(): Observable<any> {
    return this.http.get(`${this.apiUrl}/stats`);
  }

  // 2. Obtener tabla de solicitudes con paginación
  getSolicitudes(page: number = 1, limit: number = 10, estado?: string): Observable<any> {
    let params = new HttpParams()
      .set('page', page.toString())
      .set('limit', limit.toString());

    // Si mandamos un filtro de estado (ej: 'Abierta'), lo agregamos a la URL
    if (estado) {
      params = params.set('estado', estado);
    }

    return this.http.get(`${this.apiUrl}/solicitudes`, { params });
  }
}