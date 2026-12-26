import { Component, inject, input, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FooterComponent } from '../../shared/anonymous/footer/footer.component';
import { HeaderComponent } from '../../shared/anonymous/header/header.component';
import { SidebarComponent } from '../../shared/sidebar/sidebar.component';
import { PlacardComponent } from '../../components/placard/placard.component';
import { AuthService } from '../../service/auth.service';

@Component({
  selector: 'app-user',
  standalone: true,
  imports: [RouterOutlet, PlacardComponent, HeaderComponent, FooterComponent, SidebarComponent],
  templateUrl: './user.component.html',
  styleUrl: './user.component.scss'
})
export class UserComponent {

  authService = inject(AuthService)
  user = signal({ firstname: '', surname: '', passport: '', userType: '' })
  showText = input<boolean>(true)

  imageStyle: any = {
    'border-radius' : '20%'
  }

  sidebarData = [
    { label: 'dashbord', path: '/user/dashboard', icon: '' },
    { label: 'offers', path: '/user/offers', icon: '' },
    { label: 'engagement', path: '/user/engagement', icon: '' },
    { label: 'wallet', path: '/user/wallet', icon: '' },
    { label: 'post', path: '/user/post', icon: '' },
    { label: 'events', path: '/user/events', icon: '' },
    { label: 'Portfolio', path: '/user/portfolio', icon: '' },
    { label: 'promotion', path: '/user/promotion', icon: '' },
    { label: 'reviews', path: '/user/reviews', icon: '' },
    { label: 'advert', path: '/user/advert', icon: '' },
    { label: 'Profile', path: '/user/info', icon: '' },
    { label: 'business-detail', path: '/user/business-detail', icon: '' },
    { label: 'settings', path: '/user/settings', icon: '' },
  ]

  constructor()
  {
    this.userInfo()
  }

  userInfo = async () => 
  {
    const userInfo = await this.authService.userInfo()
    this.user.set(userInfo)
  }  

  ngOninit()
  {
     this.userInfo()
  }  
  
  

}
