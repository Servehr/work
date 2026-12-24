import { Component, signal } from '@angular/core';
import { PageTittleComponent } from '../section/page-tittle/page-tittle.component';

@Component({
  selector: 'app-community-post',
  standalone: true,
  imports: [PageTittleComponent],
  templateUrl: './community-post.component.html',
  styleUrl: './community-post.component.scss'
})
export class CommunityPostComponent {

   title = signal<string>('Community Post')

}
