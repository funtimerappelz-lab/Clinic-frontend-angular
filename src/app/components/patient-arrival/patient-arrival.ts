import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({ selector: 'app-patient-arrival', standalone: true, imports: [CommonModule], templateUrl: './patient-arrival.html', styleUrl: './patient-arrival.css' })
export class PatientArrivalComponent {
  @Input() initials = '';
  @Input() name = '';
  @Input() time = '';
  @Input() doctor = '';
  @Input() status = '';
}
