import { Component, inject, input, Input, model, signal } from '@angular/core';
import { ImageComponent } from '../controls/image/image.component';
import { NgClass } from '@angular/common';
import { Store } from '@ngrx/store';
import AppState from '../../state/app.state';
import { getUserToken } from '../../state/selectors/auth.selector';
import { NgIcon } from '@ng-icons/core';
import { Router } from '@angular/router';
import { DataLoaderComponent } from '../../shared/data-loader/data-loader.component';
import { bootstrapPower } from '@ng-icons/bootstrap-icons';
import { LogoutService } from '../../service/logout.service';

@Component({
  selector: 'app-placard',
  standalone: true,
  imports: [ImageComponent, NgClass, NgIcon, DataLoaderComponent],
  templateUrl: './placard.component.html',
  styleUrl: './placard.component.scss'
})
export class PlacardComponent {

  store = inject(Store<AppState>)
  endUserSession = inject(LogoutService)
  router = inject(Router)

  height: number = 100
  width: number = 100
  alt: string = 'image-here'
  logOut = signal(false);
  logout: any = bootstrapPower
  authIconSize: string = '20'
  @Input() logoutColor: string = ''
  src: string = '../../../../../man.jpg'
  imageClass: string = 'rounded-full'
  showText = input<boolean>(true)
  customClass = signal<string>('w-[100px] h-[70px] rounded-full border border-2 border-yellow-100')
  fullNameText = model<string>('text-white')
  // logoutColor = model<string>('text-white')
  IsInSession: boolean = false
  

  user = input({ firstname: '', surname: '', passport: '', userType: '' })

  @Input()
  imageStyle: any = {
       'border-radius' : '20%'
  }
  
  fullname: string = 'Grace Favour'
  position: string = 'Manager'

 
  ngOnInit(): void
  {
     this.store.select(getUserToken).subscribe((data) => 
     {
       if(data)
       {
         this.IsInSession = true
       } else {
          this.IsInSession = false
       }
     })    
  }
    
  logoutBehaviour(state: string)
  {
    this.logoutColor = state === 'over' ?  'blue' :  'red'
  }

  async logOutUser()
  {      
    this.logOut.update((currentValue: boolean) => !currentValue)
    this.endUserSession.logUserOut()
  }  
  
  // https://x.com/General_Somto/status/2134909684440265173/


}
