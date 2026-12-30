import { Component, signal } from '@angular/core';
import { PageTittleComponent } from '../section/page-tittle/page-tittle.component';

@Component({
  selector: 'app-offer',
  standalone: true,
  imports: [PageTittleComponent],
  templateUrl: './offer.component.html',
  styleUrl: './offer.component.scss'
})
export class OfferComponent {

   title = signal<string>('Offers')

     isLoading = signal(false);

  // onSubmit() 
  // {
  //   this.isLoading.set(true);

  //   // Simulate an API call
  //   setTimeout(() => {
  //     this.isLoading.set(false);
  //   }, 2000);
  // }   

}
