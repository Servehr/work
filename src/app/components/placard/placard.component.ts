import { Component, input, Input, model, signal } from '@angular/core';
import { ImageComponent } from '../controls/image/image.component';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-placard',
  standalone: true,
  imports: [ImageComponent, NgClass],
  templateUrl: './placard.component.html',
  styleUrl: './placard.component.scss'
})
export class PlacardComponent {

  height: number = 100
  width: number = 100
  alt: string = 'image-here'
  src: string = '../../../../../man.jpg'
  imageClass: string = 'rounded-full'
  showText = input<boolean>(true)
  customClass = signal<string>('w-[100px] h-[70px] rounded-full border border-2 border-yellow-100')
  fullNameText = model<string>('text-white')
  logoutColor = model<string>('text-white')

  user = input({ firstname: '', surname: '', passport: '', userType: '' })

  @Input()
  imageStyle: any = {
       'border-radius' : '20%'
  }
  
  fullname: string = 'Grace Favour'
  position: string = 'Manager'

  constructor()
  {
        
  }
  
  ngOnInit(): void
  {
    
  }
  
  // https://x.com/General_Somto/status/2134909684440265173/


}
