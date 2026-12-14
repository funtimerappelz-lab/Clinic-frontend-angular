import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import type { ClinicComponent } from '../../clinic/clinic';

@Component({ selector: 'app-clinic-appointments', standalone: true, imports: [CommonModule], templateUrl: './clinic-appointments.html', styleUrl: './clinic-appointments.css' })
export class ClinicClinicAppointmentsComponent { @Input({ required: true }) clinic!: ClinicComponent; }
