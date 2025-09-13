import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Autenticacion {

  private API_BASE = "http://localhost:3000";

  constructor(private http: HttpClient) { }

  // ✅ Login CORRECTO
  loginUser(usuario: { email: string, password: string }): Observable<any> {
    return this.http.post<any>(`${this.API_BASE}/login`, usuario);
  }

  // ✅ Registrar CORRECTO (usa /register)
  registerUser(usuario: { email: string, password: string }): Observable<any> {
    return this.http.post<any>(`${this.API_BASE}/register`, usuario);
  }
}