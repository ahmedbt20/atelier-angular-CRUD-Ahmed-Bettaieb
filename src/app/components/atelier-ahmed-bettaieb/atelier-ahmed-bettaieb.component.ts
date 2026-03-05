// src/app/components/atelier/atelier-ahmed-bettaieb.component.ts
import { Component, OnInit } from '@angular/core';
import { Atelier } from '../../models/atelier';
import { AtelierService } from '../../services/atelier.service';

@Component({
  selector: 'app-atelier-ahmed-bettaieb',
  templateUrl: './atelier-ahmed-bettaieb.component.html',
  styleUrls: ['./atelier-ahmed-bettaieb.component.css']
})
export class AtelierAhmedBettaiebComponent implements OnInit {

  ateliers: Atelier[] = [];
  newAtelier: Atelier = { nom: '', formateur: '', nbParticipant: 16, statut: true };
  selectedAtelier?: Atelier;

  constructor(private atelierService: AtelierService) {}

  ngOnInit(): void {
    this.loadAteliers();
  }

  // Load all ateliers from backend
  loadAteliers() {
    this.atelierService.getAll().subscribe(data => this.ateliers = data);
  }

  // Add a new atelier
  addAtelier() {
    this.atelierService.create(this.newAtelier).subscribe(() => {
      this.loadAteliers();
      this.resetForm();
    });
  }

  // Select an atelier for editing
  editAtelier(a: Atelier) {
    this.selectedAtelier = { ...a };
  }

  // Update selected atelier
  updateAtelier() {
    if (this.selectedAtelier?.id != null) {
      this.atelierService.update(Number(this.selectedAtelier.id), this.selectedAtelier)
        .subscribe(() => {
          this.loadAteliers();
          this.selectedAtelier = undefined;
        });
    }
  }

  // Delete an atelier
  deleteAtelier(id: any) {
    this.atelierService.delete(Number(id)).subscribe(() => this.loadAteliers());
  }

  // Reset form after adding
  resetForm() {
    this.newAtelier = { nom: '', formateur: '', nbParticipant: 16, statut: true };
  }
}