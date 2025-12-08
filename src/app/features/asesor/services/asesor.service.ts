import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AuthService } from '../../../core/services/auth.service';

@Injectable({
  providedIn: 'root'
})
export class AsesorService {
  private apiUrl = 'http://localhost:8000/asesores';

  constructor(private http: HttpClient, private auth: AuthService) {}

  private get userEmail(): string {
    return this.auth.currentUserValue?.email || '';
  }

  // 1. Ver Mercado
  getMercado(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/mercado`);
  }

  // 2. Enviar Oferta
  enviarOferta(datos: { solicitud_id: number, precio: number, mensaje: string }): Observable<any> {
    const email = this.userEmail;
    return this.http.post(`${this.apiUrl}/ofertar?email_user=${email}`, datos);
  }

  // 3. Mis Ofertas
  misOfertas(): Observable<any[]> {
    const email = this.userEmail;
    return this.http.get<any[]>(`${this.apiUrl}/mis-ofertas?email_user=${email}`);
  }
}