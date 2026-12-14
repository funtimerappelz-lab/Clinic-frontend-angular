import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import type { ClinicComponent } from '../../clinic/clinic';

@Component({ selector: 'app-clinic-sidebar', standalone: true, imports: [CommonModule], templateUrl: './clinic-sidebar.html', styleUrl: './clinic-sidebar.css' })
export class ClinicSidebarComponent { @Input({ required: true }) ctx!: ClinicComponent; }
