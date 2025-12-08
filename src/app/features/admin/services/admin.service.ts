import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AdminService {
  // Asegúrate de que el puerto sea el correcto (8000)
  private apiUrl = 'http://localhost:8000/admin';

  constructor(private http: HttpClient) {}

  getPostulacionesPendientes(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/postulaciones`);
  }

  resolverPostulacion(id: number, aprobada: boolean): Observable<any> {
    return this.http.put(`${this.apiUrl}/postulaciones/${id}/resolver?aprobada=${aprobada}`, {});
  }

  getStats(): Observable<any> {
    return this.http.get(`${this.apiUrl}/stats`);
  }
}