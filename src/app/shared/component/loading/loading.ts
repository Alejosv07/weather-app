import { Component } from '@angular/core';
@Component({
  selector: 'app-loading',
  templateUrl: './loading.html',
  styles: `
  @keyframes spin {
      to { transform: rotate(360deg); }
    }
    .animate-spin-slow {
      animation: spin 1.5s linear infinite;
    }

  :host {
    display: block;
    transition: opacity 2s ease-in-out;
  }`,
})
export class Loading {
  text = 'Cargando clima AR - Weather...';
}
