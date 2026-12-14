import { bootstrapApplication } from '@angular/platform-browser';
import { ClinicComponent } from './app/clinic/clinic';

bootstrapApplication(ClinicComponent).catch((error: unknown) => console.error(error));
