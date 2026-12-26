import { Component, signal } from '@angular/core';
import { PageTittleComponent } from '../section/page-tittle/page-tittle.component';

@Component({
  selector: 'app-engagement',
  standalone: true,
  imports: [PageTittleComponent],
  templateUrl: './engagement.component.html',
  styleUrl: './engagement.component.scss'
})
export class EngagementComponent {

   title = signal<string>('Engagements')

}
