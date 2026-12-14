import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import type { ClinicComponent } from '../../clinic/clinic';

@Component({ selector: 'app-clinic-medical-history', standalone: true, imports: [CommonModule], templateUrl: './clinic-medical-history.html', styleUrl: './clinic-medical-history.css' })
export class ClinicClinicMedicalHistoryComponent { @Input({ required: true }) clinic!: ClinicComponent; }
