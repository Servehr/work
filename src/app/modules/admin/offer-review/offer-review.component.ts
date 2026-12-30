import { Location, NgClass } from '@angular/common';
import { Component, DestroyRef, inject, Input, input, signal } from '@angular/core';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { filter, map } from 'rxjs';
import { ImageComponent } from '../../../components/controls/image/image.component';
import { Store } from '@ngrx/store';
import AppState from '../../../state/app.state';
import { getDetailedOffer } from '../../../state/selectors/offer.selector';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { GET_OFFER_DETAIL } from '../../../state/actions/offer.actions';
import { LabelComponent } from '../../../components/controls/label/label.component';
import { DataLoaderComponent } from '../../../shared/data-loader/data-loader.component';
import currencyFormatter from '../../../util/currency-formatter';
import { CommentPostComponent } from '../../../shared/comment-post/comment-post.component';
import { ModalComponent } from '../../../components/modal/modal.component';
import { OfferRatingComponent } from './offer-rating/offer-rating.component';
import { OfferReportComponent } from './offer-report/offer-report.component';
import { OfferRequestComponent } from './offer-request/offer-request.component';
import { CommentListingComponent } from '../../../shared/comment-listing/comment-listing.component';
import { AuthorizeReviewedOfferComponent } from './authorize-reviewed-offer/authorize-reviewed-offer.component';


@Component({
  selector: 'app-offer-review',
  standalone: true,
  imports: [ImageComponent, NgClass, AuthorizeReviewedOfferComponent, LabelComponent, CommentListingComponent, DataLoaderComponent, CommentPostComponent, OfferRatingComponent, OfferRequestComponent, OfferReportComponent, ModalComponent],
  templateUrl: './offer-review.component.html',
  styleUrl: './offer-review.component.scss' 
})
export class OfferReviewComponent {

  PageTitle = signal<string>('Offer Review')

  private store = inject(Store<AppState>)
  private destroyRef = inject(DestroyRef)
  private router = inject(Router)
  private activateRoute = inject(ActivatedRoute)

  private location = inject(Location);
  private history: string[] = [];

  offer = signal<string>("")
  authorizeOffer = signal<boolean>(false)

  height: number = 100
  width: number = 100
  alt: string = 'image-here'
  authIconSize: string = '20'
  src: string = '../../../../../man.jpg'
  imageClass: string = 'rounded-sm'
  customClass = signal<string>('w-[300px]')
  
  @Input()
  imageStyle: any = {
    'border-radius' : '0%'
  }

  openRating = signal<boolean>(false)
  openRequest = signal<boolean>(false)
  openReport = signal<boolean>(false)
  modalWidth = signal<string>('w-[750px]')

  review = input<string>();

  constructor() 
  {
    this.router.events
      .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe((event) => 
      {
        this.history.push(event.urlAfterRedirects);
      });
  }
  
  data = signal<any>([])  
  fetchingData = signal<boolean>(false)

  userComments = signal<{passport: string, firstname: string, surname: string, comment: string, date: string }[]>(
    [
      { passport: "https://res.cloudinary.com/l7wlwmlz/image/upload/v1797588667/passport/pbysfhpq2ncimochkkso.jpg", firstname: 'Adam', surname: 'Abel', comment: 'odje ejerjeirhoajp fpokjfo jdijfoerj eo', date: "20-10-2026" },
      { passport: "https://res.cloudinary.com/l7wlwmlz/image/upload/v1797588667/passport/pbysfhpq2ncimochkkso.jpg", firstname: 'Eve', surname: 'Mathew', comment: 'neuvnfkvm fkeoee eeerke ekekereer', date: "20-10-2026" },
      { passport: "https://res.cloudinary.com/l7wlwmlz/image/upload/v1797588667/passport/pbysfhpq2ncimochkkso.jpg", firstname: 'Can', surname: 'Stephen', comment: 'jkdjrrlkj lekrjlekrjelkrj3l3l4l kelrkjelr 3434 er', date: "20-10-2026" },
    ]
  )
  // post = input<{ rate: number, passport: string, firstname: string, surname: string, comment: string, date: string }>({ rate: 0, passport: '', firstname: '', surname: '', comment: '', date: '' })

  offerRatings = signal<{ rate: number, passport: string, firstname: string, surname: string, comment: string, date: string }[]>(
    [
      { rate: 4, passport: "https://res.cloudinary.com/l7wlwmlz/image/upload/v1797588667/passport/pbysfhpq2ncimochkkso.jpg", firstname: 'Adam', surname: 'Abel', comment: 'odje ejerjeirhoajp fpokjfo jdijfoerj eo', date: "20-10-2026" },
      { rate: 2, passport: "https://res.cloudinary.com/l7wlwmlz/image/upload/v1797588667/passport/pbysfhpq2ncimochkkso.jpg", firstname: 'Eve', surname: 'Mathew', comment: 'neuvnfkvm fkeoee eeerke ekekereer', date: "20-10-2026" },
      { rate: 5, passport: "https://res.cloudinary.com/l7wlwmlz/image/upload/v1797588667/passport/pbysfhpq2ncimochkkso.jpg", firstname: 'Can', surname: 'Stephen', comment: 'jkdjrrlkj lekrjlekrjelkrj3l3l4l kelrkjelr 3434 er', date: "20-10-2026" },
    ]
  )

  
  offerReport = signal<{ type: string, passport: string, firstname: string, surname: string, comment: string, date: string }[]>(
    [
      { type: 'scam', passport: "https://res.cloudinary.com/l7wlwmlz/image/upload/v1797588667/passport/pbysfhpq2ncimochkkso.jpg", firstname: 'Adam', surname: 'Abel', comment: 'odje ejerjeirhoajp fpokjfo jdijfoerj eo', date: "20-10-2026" },
      { type: 'Impersonation', passport: "https://res.cloudinary.com/l7wlwmlz/image/upload/v1797588667/passport/pbysfhpq2ncimochkkso.jpg", firstname: 'Eve', surname: 'Mathew', comment: 'neuvnfkvm fkeoee eeerke ekekereer', date: "20-10-2026" },
      { type: 'scam', passport: "https://res.cloudinary.com/l7wlwmlz/image/upload/v1797588667/passport/pbysfhpq2ncimochkkso.jpg", firstname: 'Can', surname: 'Stephen', comment: 'jkdjrrlkj lekrjlekrjelkrj3l3l4l kelrkjelr 3434 er', date: "20-10-2026" },
    ]
  )

  
  async ngOnInit()
  {
    // const offerId = this.activateRoute.snapshot.params['review']
    const offerId = this.activateRoute.snapshot.paramMap.get('review')!
    this.offer.set(offerId)

    this.fetchingData.set(true)

    this.store.select(getDetailedOffer)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((data: any) => 
      {
        if(data) 
        {
          this.data.set(data);
          this.fetchingData.set(false);
        }
      }); 
    this.store.dispatch(GET_OFFER_DETAIL({ offerDetail: this.offer() })) 
  }  

  back(): void 
  {
    this.history.pop();
    if (this.history.length > 0) 
    {
      this.location.back();
    } else {
      this.router.navigateByUrl('/'); // Fallback route
    }
  }

  formatAmount(amount: any)
  {
    return currencyFormatter(amount)
  }

  percentage(amount: any)
  {
    const percent = Number(amount) * 0.15
    return currencyFormatter(percent.toString())
  }

  rateOpen()
  {
    this.openRating.set(true)
  } 

  closeRating()
  {
    this.openRating.set(false)
  }

  requestOpen()
  {
    this.openRequest.set(true)
  }

  closeRequest()
  {
    this.openRequest.set(false)
  } 

  reportOpen()
  {
    this.openReport.set(true)
  }

  closeReport()
  {
    this.openReport.set(false)
  } 

  authorize()
  {
    this.authorizeOffer.set(true)
  }

  closeAuthorize()
  {
    this.authorizeOffer.set(false)
  }



}
