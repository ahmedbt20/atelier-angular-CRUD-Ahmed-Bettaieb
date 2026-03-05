import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Atelier } from '../models/atelier';

@Injectable({
  providedIn: 'root'
})
export class AtelierService {

  private apiUrl = 'http://localhost:3000/ateliers'; // backend URL

  constructor(private http: HttpClient) {}

  // GET all ateliers
  getAll(): Observable<Atelier[]> {
    return this.http.get<Atelier[]>(this.apiUrl);
  }

  // POST create new atelier with proper field mapping
  create(atelier: Atelier): Observable<Atelier> {
    const payload = {
      nom: atelier.nom,
      emailFormateur: atelier.formateur, // map frontend field to backend
      nbrParticipant: atelier.nbParticipant,
      statut: atelier.statut
    };
    return this.http.post<Atelier>(this.apiUrl, payload);
  }

  // PUT update atelier with proper field mapping
  update(id: number, atelier: Atelier): Observable<Atelier> {
    const payload = {
      nom: atelier.nom,
      emailFormateur: atelier.formateur,
      nbrParticipant: atelier.nbParticipant,
      statut: atelier.statut
    };
    return this.http.put<Atelier>(`${this.apiUrl}/${id}`, payload);
  }

  // DELETE atelier
  delete(id: number) {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}