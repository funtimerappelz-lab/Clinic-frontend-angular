import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({ selector: 'app-clinic-appointment-row', standalone: true, imports: [CommonModule], templateUrl: './appointment-row.html', styleUrl: './appointment-row.css' })
export class ClinicAppointmentRowComponent {
  @Input() time = '';
  @Input() patientInitials = '';
  @Input() patientName = '';
  @Input() reason = '';
  @Input() doctorName = '';
  @Input() status = '';
  @Input() statusClass = '';
}
