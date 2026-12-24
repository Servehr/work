import { Component, signal } from '@angular/core';
import { PageTittleComponent } from '../section/page-tittle/page-tittle.component';

@Component({
  selector: 'app-wallet',
  standalone: true,
  imports: [PageTittleComponent],
  templateUrl: './wallet.component.html',
  styleUrl: './wallet.component.scss'
})
export class WalletComponent {

   title = signal<string>('Wallet')

}
