import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-hyperlink-navigate-to',
  standalone: true,
  imports: [],
  templateUrl: './hyperlink-navigate-to.component.html',
  styleUrl: './hyperlink-navigate-to.component.scss'
})
export class HyperlinkNavigateToComponent {

  readonly value = input<{ path: string, text: string }>()
  clickEvent = output<string>()

  redirect()
  {
    this.clickEvent.emit(this.value()?.path!)
  }

}
