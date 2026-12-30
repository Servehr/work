import { Component, Input, input, signal } from '@angular/core';
import { ImageComponent } from '../../components/controls/image/image.component';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-comment-listing',
  standalone: true,
  imports: [ImageComponent, NgClass],
  templateUrl: './comment-listing.component.html',
  styleUrl: './comment-listing.component.scss'
})
export class CommentListingComponent {

  height: number = 100
  width: number = 100
  alt: string = 'image-here'
  authIconSize: string = '20'
  src: string = '../../../../../man.jpg'
  imageClass: string = 'rounded-sm'
  customClass = signal<string>('w-[30px] rounded-full')

 @Input()
  imageStyle: any = {
    'border-radius' : '0%'
  }  

  post = input<{ rate: number, passport: string, firstname: string, surname: string, comment: string, date: string }>({ rate: 0, passport: '', firstname: '', surname: '', comment: '', date: '' })

}
