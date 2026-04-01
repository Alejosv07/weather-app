import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class DateNow {
  dateNow = signal("");
}
