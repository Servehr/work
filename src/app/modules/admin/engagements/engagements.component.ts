import { Component, signal } from '@angular/core';
import { PageTittleComponent } from '../../user/section/page-tittle/page-tittle.component';

@Component({
  selector: 'app-engagements',
  standalone: true,
  imports: [PageTittleComponent],
  templateUrl: './engagements.component.html',
  styleUrl: './engagements.component.scss'
})
export class EngagementsComponent {

   title = signal<string>('Engagements')

}