import { Component, Input, input, signal } from '@angular/core';
import { ImageComponent } from '../../../../components/controls/image/image.component';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-offer-report',
  standalone: true,
  imports: [ImageComponent, NgClass],
  templateUrl: './offer-report.component.html',
  styleUrl: './offer-report.component.scss'
})
export class OfferReportComponent {

  title = input<string>('')

  height: number = 100
  width: number = 100
  alt: string = 'image-here'
  authIconSize: string = '20'
  src: string = '../../../../../man.jpg'
  imageClass: string = 'rounded-sm'
  customClass = input<string>('w-[30px] rounded-full')

  
  @Input()
    imageStyle: any = {
      'border-radius' : '0%'
  } 

  post = input<{ type: string, passport: string, firstname: string, surname: string, comment: string, date: string }[]>([{ type: '', passport: '', firstname: '', surname: '', comment: '', date: '' }])

}
