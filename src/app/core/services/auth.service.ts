import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { AuthResponse, LoginDto, RegisterDto } from '../models/auth.models';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  // URL de tu API Python (localhost de la VM)
  private apiUrl = 'http://localhost:8000/auth';

  // Manejo del estado del usuario (Reactivo)
  private currentUserSubject = new BehaviorSubject<AuthResponse | null>(null);
  public currentUser$ = this.currentUserSubject.asObservable();

  // --- ESTE ES EL GETTER QUE TE FALTABA ---
  public get currentUserValue(): AuthResponse | null {
    return this.currentUserSubject.value;
  }
  // ----------------------------------------

  constructor(private http: HttpClient) {
    this.loadToken();
  }

  // Cargar token del almacenamiento local al iniciar
  private loadToken() {
    // Verificamos si existe localStorage (para evitar errores en SSR)
    if (typeof localStorage !== 'undefined') {
      const token = localStorage.getItem('token');
      const user = localStorage.getItem('user');
      if (token && user) {
        this.currentUserSubject.next(JSON.parse(user));
      }
    }
  }

  register(datos: RegisterDto): Observable<any> {
    return this.http.post(`${this.apiUrl}/register`, datos);
  }

  login(datos: LoginDto): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiUrl}/login`, datos).pipe(
      tap(response => {
        // Guardar sesión
        localStorage.setItem('token', response.access_token);
        localStorage.setItem('user', JSON.stringify(response));
        this.currentUserSubject.next(response);
      })
    );
  }

  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    this.currentUserSubject.next(null);
  }

  // Helper para obtener el rol actual
  get currentRole(): string | null {
    return this.currentUserSubject.value?.rol || null;
  }
  
  get isAuthenticated(): boolean {
    return !!this.currentUserSubject.value;
  }
}