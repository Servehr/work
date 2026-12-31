import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-show-interest-in-offer',
  standalone: true,
  imports: [],
  templateUrl: './show-interest-in-offer.component.html',
  styleUrl: './show-interest-in-offer.component.scss'
})
export class ShowInterestInOfferComponent {

  modalWidth = signal<string>('w-[750px]')

  closeInterestInOffer()
  {
    
  }
  
}