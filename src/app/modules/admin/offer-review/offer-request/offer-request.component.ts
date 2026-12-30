import { Component, input } from '@angular/core';
import { CommentListingComponent } from '../../../../shared/comment-listing/comment-listing.component';

@Component({
  selector: 'app-offer-request',
  standalone: true,
  imports: [CommentListingComponent],
  templateUrl: './offer-request.component.html',
  styleUrl: './offer-request.component.scss'
})
export class OfferRequestComponent {

  title = input<string>('')
  post = input<{ rate: number, passport: string, firstname: string, surname: string, comment: string, date: string }[]>([{ rate: 0, passport: '', firstname: '', surname: '', comment: '', date: '' }])

}
