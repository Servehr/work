import { Component, input } from '@angular/core';

@Component({
  selector: 'app-data-loader',
  standalone: true,
  template: `
    @if (isLoading()) {
      <div class="loader-overlay">
        <div 
          class="spinner" 
          [style.width.px]="size()" 
          [style.height.px]="size()"
          [style.borderTopColor]="color()">
        </div>
      </div>
    }
  `,
  styles: [`
    .spinner {
      border: 4px solid #e5e7eb;
      border-top: 4px solid #3b82f6;
      border-radius: 50%;
      animation: spin 0.8s linear infinite;
    }

    @keyframes spin {
      to { transform: rotate(360deg); }
    }
  `]
})
export class DataLoaderComponent {

  isLoading = input<boolean>(true);
  size = input<number>(40);
  color = input<string>('#f1332c');

}

