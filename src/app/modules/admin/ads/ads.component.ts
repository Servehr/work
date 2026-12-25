import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-ads',
  standalone: true,
  imports: [],
  templateUrl: './ads.component.html',
  styleUrl: './ads.component.scss'
})
export class AdsComponent {

   PageTitle = signal<string>('Adverts')

}
