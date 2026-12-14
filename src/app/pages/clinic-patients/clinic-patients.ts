import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import type { ClinicComponent } from '../../clinic/clinic';

@Component({ selector: 'app-clinic-patients', standalone: true, imports: [CommonModule], templateUrl: './clinic-patients.html', styleUrl: './clinic-patients.css' })
export class ClinicClinicPatientsComponent { @Input({ required: true }) clinic!: ClinicComponent; }
