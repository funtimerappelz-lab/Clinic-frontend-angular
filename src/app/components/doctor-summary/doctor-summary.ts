import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({ selector: 'app-doctor-summary', standalone: true, imports: [CommonModule], templateUrl: './doctor-summary.html', styleUrl: './doctor-summary.css' })
export class DoctorSummaryComponent {
  @Input() initials = '';
  @Input() name = '';
  @Input() specialty = '';
  @Input() room = '';
  @Input() visitsToday = 0;
}
