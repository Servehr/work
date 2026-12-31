import { NgStyle } from '@angular/common';
import { Component, input, signal } from '@angular/core';

@Component({
  selector: 'app-label',
  standalone: true,
  imports: [NgStyle],
  templateUrl: './label.component.html',
  styleUrl: './label.component.scss'
})
export class LabelComponent {

   // style: string = 'rounded-lg'

   style: any = {
     'border-raidus' : '0%'
   }

   title = input<string>('')
   content = input<string>('')
   noBorder = input<boolean>(false)
   textColor = input<string>('text-gray-400')

}
