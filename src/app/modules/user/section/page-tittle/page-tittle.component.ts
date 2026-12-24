import { Component, input } from '@angular/core';

@Component({
  selector: 'app-page-tittle',
  standalone: true,
  imports: [],
  templateUrl: './page-tittle.component.html',
  styleUrl: './page-tittle.component.scss'
})
export class PageTittleComponent {

   title = input()

}
