import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AdminService {
  private apiUrl = 'http://localhost:8000/admin';

  constructor(private http: HttpClient) {}

  // ------------------------------------------------------------
  // 1. GESTIÓN DE POSTULACIONES (Aprobar/Rechazar Asesores)
  // ------------------------------------------------------------
  getPostulacionesPendientes(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/postulaciones`);
  }

  resolverPostulacion(id: number, aprobada: boolean): Observable<any> {
    const params = new HttpParams().set('aprobada', aprobada.toString());
    return this.http.put(`${this.apiUrl}/postulaciones/${id}/resolver`, {}, { params });
  }

  // ------------------------------------------------------------
  // 2. DASHBOARD: ESTADÍSTICAS Y TABLAS
  // ------------------------------------------------------------
  
  getStats(): Observable<any> {
    return this.http.get(`${this.apiUrl}/stats`);
  }

  getSolicitudes(page: number = 1, limit: number = 10, estado?: string): Observable<any> {
    let params = new HttpParams()
      .set('page', page.toString())
      .set('limit', limit.toString());

    if (estado) {
      params = params.set('estado', estado);
    }

    return this.http.get(`${this.apiUrl}/solicitudes`, { params });
  }

  // ------------------------------------------------------------
  // 3. NUEVO: EXPORTACIÓN DE REPORTES
  // ------------------------------------------------------------
  exportData(format: 'pdf' | 'csv' | 'json' | 'xml', estado?: string): Observable<Blob> {
    let params = new HttpParams();
    if (estado) {
      params = params.set('estado', estado);
    }
    
    // IMPORTANTE: responseType: 'blob' es necesario para descargar archivos binarios
    return this.http.get(`${this.apiUrl}/export/${format}`, { 
      params, 
      responseType: 'blob' 
    });
  }
}