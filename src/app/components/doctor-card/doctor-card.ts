import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'article[doctorCard]',
  standalone: true,
  templateUrl: './doctor-card.html',
  styleUrl: './doctor-card.css',
})
export class DoctorCardComponent {
  @Input({ required: true }) doctorId = 0;
  @Input({ required: true }) name = '';
  @Input({ required: true }) specialty = '';
  @Input({ required: true }) email = '';
  @Input({ required: true }) room = '';
  @Input() visitsToday = 0;
  @Output() schedule = new EventEmitter<number>();

  initials(value: string): string { return value.trim().split(/\s+/).map(part => part[0] ?? '').slice(0, 2).join('').toUpperCase(); }
}
