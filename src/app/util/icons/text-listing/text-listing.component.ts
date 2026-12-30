import { Component, input, signal } from '@angular/core';

@Component({
  selector: 'app-text-listing',
  standalone: true,
  imports: [],
  templateUrl: './text-listing.component.html',
  styleUrl: './text-listing.component.scss'
})
export class TextListingComponent {

  readonly value = input<[]>([])
  textRows = signal<string[]>([])

  ngOnInit()
  {
    this.value()?.map((row: { name: string }) => 
      {
        this.textRows().push(row?.name)
      }
    )
  }

  ngCheck()
  {

  }

}
