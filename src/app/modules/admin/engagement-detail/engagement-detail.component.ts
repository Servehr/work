import { Location, NgClass } from '@angular/common';
import { Component, inject, Input, input, signal } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { filter, map } from 'rxjs';
import { ImageComponent } from '../../../components/controls/image/image.component';


@Component({
  selector: 'app-engagement-detail',
  standalone: true,
  imports: [ImageComponent, NgClass],
  templateUrl: './engagement-detail.component.html',
  styleUrl: './engagement-detail.component.scss'
})
export class EngagementDetailComponent {

   PageTitle = signal<string>('Offer Review')

   private router = inject(Router);
   private location = inject(Location);
   private history: string[] = [];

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

}

