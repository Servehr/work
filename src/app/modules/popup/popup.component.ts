import { Component, OnInit, inject, PLATFORM_ID, signal, effect } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators, FormGroup, FormControl } from '@angular/forms';
import { Router } from '@angular/router';
import { Store } from '@ngrx/store';
import AppState from '../../state/app.state';
import { getSpinnerStatus } from '../../state/selectors/spinner.selector';
import { SetLoadingStatus } from '../../state/actions/spinner.action';
import { SUBSCRIBE } from '../../state/actions/user.actions';
import { delay, of } from 'rxjs';
import { DataLoaderComponent } from '../../shared/data-loader/data-loader.component';

@Component({
  selector: 'app-popup',
  standalone: true,
  imports: [ReactiveFormsModule, DataLoaderComponent],
  templateUrl: './popup.component.html',
  styleUrl: './popup.component.scss'
})
export class PopupComponent implements OnInit 
{
  private router = inject(Router)
  private platformId = inject(PLATFORM_ID);

  subscribe: FormGroup;
  disabled: boolean = false
  isLoading = signal<boolean>(false)
  statusCode = signal<number>(0)
  userEmail: string = ''
  inputStyle: any = {
    'border-raidus' : '30%'
  }

  errorMessages = 
  { 
    required: 'Enter email',
    email: 'Enter a valid email'
  } 

  isOpen = signal(false);
  isSubmitted = signal(false);

  
  constructor(private store: Store<AppState>) 
  { 
    this.subscribe = new FormGroup(
     {
      email: new FormControl('', [Validators.required, Validators.email])
     }
    )
    effect(() => 
     {
       if(this.statusCode() === 200)
       {
         this.subscribe.reset()
       }
     }, { allowSignalWrites: true });
  } 

  ngOnInit()
  {
     this.isLoading.set(false)
     this.store.select(getSpinnerStatus).subscribe((data: any) => 
     {
       if(data?.loader?.page === 'letter-for-user')
       {
         if(data?.loader?.statusCode === 400)
         {
            this.isSubmitted.set(false)
            this.isLoading.set(false)
         }
         if(data?.loader?.statusCode === 200)
         {
            this.isSubmitted.set(true)
            this.isLoading.set(false)
         }        
       }
     }) 

    if (isPlatformBrowser(this.platformId)) 
    {
      localStorage.setItem('newsletter_dismissed', 'true') 
      const hasSeenPopup = localStorage.getItem('newsletter_dismissed');
      
      if(!hasSeenPopup) 
      {
        // Delay popup by 2 seconds for better UX
        setTimeout(() => {
          this.isOpen.set(true);
        }, 2000);
      }
    }     
  }

  reload = () => 
  {
     this.router.navigateByUrl('/', { skipLocationChange: true }).then(() => 
      {
        this.router.navigate([this.router.url]);
      });
  }
  
  subscribeForNewsletter = () => 
  {
    if(this.subscribe.valid)
    {
      this.isLoading.set(true)
      this.store.dispatch(SetLoadingStatus({ loader: { loading: true, statusCode: 0 } }))
      of(this.subscribe.value)
      .pipe(delay(1000))
      .subscribe(UserDetail => 
        { 
          const email: string  = UserDetail['email']!  
          this.store.dispatch(SUBSCRIBE({ email }))
        })
      } else {
         this.subscribe.markAllAsTouched()
     }
  }

  close(): void 
  {
    this.isOpen.set(false);
    if (isPlatformBrowser(this.platformId)) 
    {
      localStorage.setItem('newsletter_dismissed', 'true');
      setTimeout(() => {
        localStorage.setItem('newsletter_dismissed', '')
      })
    }
  }

    
}
