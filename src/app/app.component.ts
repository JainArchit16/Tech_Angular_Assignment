import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SpeechService } from './speech.service';

interface OrderRow {
  product: string | null;
  quantity: number | null;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
})
export class AppComponent {
  maxLimitReached = false;

  products = ['Pencil', 'Eraser', 'Pens'];
  quantities = [0, 1, 2, 3, 4, 5];

  rows: OrderRow[] = [{ product: null, quantity: null }];
  finalOrder: OrderRow[] = [];

  rowErrors: boolean[] = [];
  showValidationError = false;

  constructor(private speech: SpeechService) {}

  onChange(index: number) {
    this.showValidationError = false;
    this.maxLimitReached = false;

    const row = this.rows[index];
    this.rowErrors[index] =
      (row.product !== null && row.quantity === null) ||
      (row.product === null && row.quantity !== null);

    const last = this.rows[this.rows.length - 1];

    if (last.product !== null && last.quantity !== null) {
      if (this.rows.length < 8) {
        this.rows.push({ product: null, quantity: null });
      } else {
        this.maxLimitReached = true;
      }
    }
  }

  showOrder() {
    this.finalOrder = this.rows.filter(
      (r) => r.product !== null && r.quantity !== null
    );

    if (this.finalOrder.length === 0) {
      this.showValidationError = true;
      return;
    }

    this.rows = [...this.finalOrder];
    this.rowErrors = [];
    this.showValidationError = false;
  }

  speakOrder() {
    if (!this.finalOrder.length) return;

    const text = this.finalOrder
      .map((o) => `${o.product} quantity ${o.quantity}`)
      .join(', ');

    this.speech.speak(text);
  }
}
