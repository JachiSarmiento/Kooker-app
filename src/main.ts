import { bootstrapApplication } from '@angular/platform-browser';
import { App } from './app/app'; // Ensure this points to the file where you pasted the Kooker component

bootstrapApplication(App)
  .catch((err) => console.error(err));