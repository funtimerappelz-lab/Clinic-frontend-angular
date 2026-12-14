import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import type { ClinicComponent } from '../../clinic/clinic';

@Component({ selector: 'app-clinic-billing', standalone: true, imports: [CommonModule], templateUrl: './clinic-billing.html', styleUrl: './clinic-billing.css' })
export class ClinicClinicBillingComponent { @Input({ required: true }) clinic!: ClinicComponent; }
