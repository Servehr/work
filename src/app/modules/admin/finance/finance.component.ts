import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-finance',
  standalone: true,
  imports: [],
  templateUrl: './finance.component.html',
  styleUrl: './finance.component.scss'
})
export class FinanceComponent {

  PageTitle = signal<string>('Finance')

}
