import { Component, signal } from '@angular/core';
import { PageTittleComponent } from '../section/page-tittle/page-tittle.component';

@Component({
  selector: 'app-happening',
  standalone: true,
  imports: [PageTittleComponent],
  templateUrl: './happening.component.html',
  styleUrl: './happening.component.scss'
})
export class HappeningComponent {

   title = signal<string>('Events')

}
