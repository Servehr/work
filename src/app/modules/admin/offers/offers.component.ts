import { Component, signal } from '@angular/core';
import { LoaderComponent } from '../../../components/loader/loader.component';

@Component({
  selector: 'app-offers',
  standalone: true,
  imports: [LoaderComponent],
  templateUrl: './offers.component.html',
  styleUrl: './offers.component.scss'
})
export class OffersComponent {

  PageTitle = signal<string>('Offers')

}
