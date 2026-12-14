import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import type { ClinicComponent } from '../../clinic/clinic';

@Component({ selector: 'app-clinic-prescriptions', standalone: true, imports: [CommonModule], templateUrl: './clinic-prescriptions.html', styleUrl: './clinic-prescriptions.css' })
export class ClinicClinicPrescriptionsComponent { @Input({ required: true }) clinic!: ClinicComponent; }
