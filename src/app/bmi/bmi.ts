import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

type BmiCategory = 'Underweight' | 'Normal' | 'Overweight' | 'Obese';

@Component({
  selector: 'app-bmi',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './bmi.html',
  styleUrls: ['./bmi.css'],
})
export class BmiComponent {
  weightKg: number | null = null;
  heightCm: number | null = null;

  get bmi(): number | null {
    if (this.weightKg === null || this.heightCm === null) return null;
    if (this.weightKg <= 0 || this.heightCm <= 0) return null;

    const heightM = this.heightCm / 100;
    const value = this.weightKg / (heightM * heightM);
    return Number(value.toFixed(1));
  }

  get category(): BmiCategory | null {
    const v = this.bmi;
    if (v === null) return null;

    if (v < 18.5) return 'Underweight';
    if (v < 25) return 'Normal';
    if (v < 30) return 'Overweight';
    return 'Obese';
  }

  get categoryClass(): string {
    const c = this.category;
    if (!c) return '';
    return c.toLowerCase();
  }

  clear(): void {
    this.weightKg = null;
    this.heightCm = null;
  }
}
