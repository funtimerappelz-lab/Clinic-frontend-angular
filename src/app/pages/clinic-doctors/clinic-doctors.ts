import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import type { ClinicComponent } from '../../clinic/clinic';
import { DoctorCardComponent } from '../../components/doctor-card/doctor-card';

@Component({ selector: 'app-clinic-doctors', standalone: true, imports: [CommonModule, DoctorCardComponent], templateUrl: './clinic-doctors.html', styleUrl: './clinic-doctors.css' })
export class ClinicClinicDoctorsComponent { @Input({ required: true }) clinic!: ClinicComponent; }
