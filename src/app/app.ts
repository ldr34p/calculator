import { Component, signal } from '@angular/core';
import { BmiComponent } from './bmi/bmi';

@Component({
  selector: 'app-root',
  imports: [BmiComponent],
  template: '<app-bmi></app-bmi>',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('calculator');
}
