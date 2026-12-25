import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-botin-content',
  standalone: true,
  imports: [],
  templateUrl: './botin-content.component.html',
  styleUrl: './botin-content.component.scss'
})
export class BotinContentComponent {
  
  // readonly value = input.required<{ count?: number, data?: any, text?: string }>()
  // readonly clickEvent = output<{ count?: number, data?: any, text?: string }>()
  
  readonly value = input.required<any>()
  readonly clickEvent = output<any>()
  labelName = input<string>()
  editColor: string = 'blue'

  style: any = 
  {
    'color': 'blue'
  }

  onClick(): void 
  {
    this.clickEvent.emit(this.value()!)
  }

  ChangeOnButtonHoverIn()
  {
    this.style = {
     'color': '#ffca0a'   
    }
  }

  ChangeOnButtonHoverOut()
  {
    this.style = {
     'color': 'blue'  
    } 
  }

}
