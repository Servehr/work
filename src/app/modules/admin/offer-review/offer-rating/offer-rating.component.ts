import { Component, input } from '@angular/core';
import { CommentPostComponent } from '../../../../shared/comment-post/comment-post.component';
import { CommentListingComponent } from '../../../../shared/comment-listing/comment-listing.component';

@Component({
  selector: 'app-offer-rating',
  standalone: true,
  imports: [CommentListingComponent],
  templateUrl: './offer-rating.component.html',
  styleUrl: './offer-rating.component.scss'
})
export class OfferRatingComponent {

  title = input<string>('')
  post = input<{ rate: number, passport: string, firstname: string, surname: string, comment: string, date: string }[]>([{ rate: 0, passport: '', firstname: '', surname: '', comment: '', date: '' }])

}
