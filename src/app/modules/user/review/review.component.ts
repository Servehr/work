import { Component, signal } from '@angular/core';
import { PageTittleComponent } from '../section/page-tittle/page-tittle.component';

@Component({
  selector: 'app-review',
  standalone: true,
  imports: [PageTittleComponent],
  templateUrl: './review.component.html',
  styleUrl: './review.component.scss'
})
export class ReviewComponent {

   title = signal<string>('Reviews')

}
