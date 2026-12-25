import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-tvet',
  standalone: true,
  imports: [],
  templateUrl: './tvet.component.html',
  styleUrl: './tvet.component.scss'
})
export class TvetComponent {

  PageTitle = signal<string>('TVet')

}
