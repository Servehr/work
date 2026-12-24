import { Component, signal } from '@angular/core';
import { PageTittleComponent } from '../section/page-tittle/page-tittle.component';

@Component({
  selector: 'app-business-detail',
  standalone: true,
  imports: [PageTittleComponent],
  templateUrl: './business-detail.component.html',
  styleUrl: './business-detail.component.scss'
})
export class BusinessDetailComponent {

   title = signal<string>('Business Details')

}
