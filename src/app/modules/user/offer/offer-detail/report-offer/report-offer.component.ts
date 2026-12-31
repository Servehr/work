import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-report-offer',
  standalone: true,
  imports: [],
  templateUrl: './report-offer.component.html',
  styleUrl: './report-offer.component.scss'
})
export class ReportOfferComponent {

  modalWidth = signal<string>('w-[750px]')

  closeReport()
  {
    
  }
  
}