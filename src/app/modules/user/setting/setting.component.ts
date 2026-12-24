import { Component, signal } from '@angular/core';
import { PageTittleComponent } from '../section/page-tittle/page-tittle.component';

@Component({
  selector: 'app-setting',
  standalone: true,
  imports: [PageTittleComponent],
  templateUrl: './setting.component.html',
  styleUrl: './setting.component.scss'
})
export class SettingComponent {

  title = signal<string>('Settings')

}
