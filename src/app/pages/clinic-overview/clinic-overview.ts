import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import type { ClinicComponent } from '../../clinic/clinic';
import { DoctorSummaryComponent } from '../../components/doctor-summary/doctor-summary';
import { PatientArrivalComponent } from '../../components/patient-arrival/patient-arrival';
import { ClinicAppointmentRowComponent } from '../../components/appointment-row/appointment-row';
import { ClinicStatCardComponent } from '../../components/clinic-stat-card/clinic-stat-card';

@Component({ selector: 'app-clinic-overview', standalone: true, imports: [CommonModule, ClinicStatCardComponent, ClinicAppointmentRowComponent, PatientArrivalComponent, DoctorSummaryComponent], templateUrl: './clinic-overview.html', styleUrl: './clinic-overview.css' })
export class ClinicClinicOverviewComponent { @Input({ required: true }) clinic!: ClinicComponent; }
