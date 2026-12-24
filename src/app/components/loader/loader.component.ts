import { Component, input } from '@angular/core';
import { GifComponent } from '../controls/gif/gif.component';

@Component({
  selector: 'app-loader',
  standalone: true,
  imports: [GifComponent],
  templateUrl: './loader.component.html',
  styleUrl: './loader.component.scss'
})
export class LoaderComponent {

  height = input<number>(45)
  width = input<number>(45)

  alt: string = 'image-here'
  src: string = '../../../../../loader.gif'
  
}