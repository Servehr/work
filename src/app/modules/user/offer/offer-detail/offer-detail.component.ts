import { Location, NgClass } from '@angular/common';
import { Component, DestroyRef, inject, Input, input, signal } from '@angular/core';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { filter, map } from 'rxjs';
import { ImageComponent } from '../../../../components/controls/image/image.component';
import { Store } from '@ngrx/store';
import AppState from '../../../../state/app.state';
import { getDetailedOffer } from '../../../../state/selectors/offer.selector';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { GET_OFFER_DETAIL } from '../../../../state/actions/offer.actions';
import { LabelComponent } from '../../../../components/controls/label/label.component';
import { DataLoaderComponent } from '../../../../shared/data-loader/data-loader.component';
import currencyFormatter from '../../../../util/currency-formatter';
import { CommentPostComponent } from '../../../../shared/comment-post/comment-post.component';
import { ModalComponent } from '../../../../components/modal/modal.component';
import { AbstractControl, FormControl, FormGroup, ReactiveFormsModule, ValidationErrors } from '@angular/forms';
import { getResponseMessage } from '../../../../state/selectors/spinner.selector';
import { InputFieldComponent } from '../../../../components/controls/input-field/input-field.component';
import { BotinComponent } from '../../../../components/controls/botin/botin.component';
import { TextAreaComponent } from '../../../../components/controls/text-area/text-area.component';


export const CommentDescriptionRequired = (control: AbstractControl): ValidationErrors | null => 
{
   return control.value?.length === 0 || control?.value === -1 || control.value === null ? { commentDescriptionRequired : 'commentDescriptionRequired' } :  null
}

@Component({
  selector: 'app-offer-detail',
  standalone: true,
  imports: [ImageComponent, ReactiveFormsModule, TextAreaComponent, BotinComponent, NgClass, LabelComponent, DataLoaderComponent, InputFieldComponent, CommentPostComponent, ModalComponent],
  templateUrl: './offer-detail.component.html',
  styleUrl: './offer-detail.component.scss'
})
export class OfferDetailComponent {

  PageTitle = signal<string>('Offer Review')

  private store = inject(Store<AppState>)
  private destroyRef = inject(DestroyRef)
  private router = inject(Router)
  private activateRoute = inject(ActivatedRoute)

  private location = inject(Location);
  private history: string[] = [];

  offer = signal<string>("")
  authorizeOffer = signal<boolean>(false)

  isLoading = signal<boolean>(false)
  height: number = 100
  width: number = 100
  alt: string = 'image-here'
  authIconSize: string = '20'
  src: string = '../../../../../../man.jpg'
  imageClass: string = 'rounded-sm'
  customClass = signal<string>('w-[300px]')
  
  rows: number = 4
  cols: number = 20

  rateOffer = signal<boolean>(false)
  reportOffer = signal<boolean>(false)
  interestInOffer = signal<boolean>(false)
  
  @Input()
  imageStyle: any = {
    'border-radius' : '0%'
  }
  
  style: any = {
    'background-color' : '#be9d18',
    'color': 'black',
    'padding': '20px'
  }

  modalWidth = signal<string>('w-[750px]')

  review = input<string>();

  commentForm: FormGroup

  errorMessages = {
    commentDescriptionRequired: 'Enter message'
  }

  userComments = signal<{passport: string, firstname: string, surname: string, comment: string, date: string }[]>(
    [
      { passport: "https://res.cloudinary.com/l7wlwmlz/image/upload/v1797588667/passport/pbysfhpq2ncimochkkso.jpg", firstname: 'Adam', surname: 'Abel', comment: 'odje ejerjeirhoajp fpokjfo jdijfoerj eo', date: "20-10-2026" },
      { passport: "https://res.cloudinary.com/l7wlwmlz/image/upload/v1797588667/passport/pbysfhpq2ncimochkkso.jpg", firstname: 'Eve', surname: 'Mathew', comment: 'neuvnfkvm fkeoee eeerke ekekereer', date: "20-10-2026" },
      { passport: "https://res.cloudinary.com/l7wlwmlz/image/upload/v1797588667/passport/pbysfhpq2ncimochkkso.jpg", firstname: 'Can', surname: 'Stephen', comment: 'jkdjrrlkj lekrjlekrjelkrj3l3l4l kelrkjelr 3434 er', date: "20-10-2026" },
    ]
  )

  constructor() 
  {
    this.router.events
      .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe((event) => 
      {
        this.history.push(event.urlAfterRedirects);
      });


      this.commentForm = new FormGroup(
        {
          comment: new FormControl('', [CommentDescriptionRequired])
        }
      ) 
      this.store.select(getResponseMessage).subscribe((data) => 
      {
        const { statusCode, msg } = data.response
        //  this.message = msg
        //  this.statusCode = statusCode
      })      
  }
  
  data = signal<any>([])  
  fetchingData = signal<boolean>(false)
  
  async ngOnInit()
  {
    // const offerId = this.activateRoute.snapshot.params['review']
    const offerId = this.activateRoute.snapshot.paramMap.get('detail')!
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

  openRateOffer()
  {
    this.rateOffer.set(true)
  }

  closeRatingOffer()
  {
    this.rateOffer.set(false)
  }

  openReportOffer()
  {
    this.reportOffer.set(true)
  }

  closeReportOffer()
  {
    this.reportOffer.set(false)
  }

  openInterestInOffer()
  {
    this.interestInOffer.set(true)
  }

  closeInterestInOffer()
  {
    this.interestInOffer.set(false)
  }

  write()
  {

  }

  writeComment()
  {

  }    

  ChangeOnButtonHoverIn()
  {
    this.style = {
      'background-color' : '#776005',
      'color': 'white',
      'padding': '20px'         
    }
  }

  ChangeOnButtonHoverOut()
  {
     this.style = {
      'background-color' : '#be9d18',
      'color': 'black',
      'padding': '20px'        
    } 
  }

  closeModal()
  {

  }



}
