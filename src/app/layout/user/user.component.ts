import { Component, inject, input, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FooterComponent } from '../../shared/anonymous/footer/footer.component';
import { HeaderComponent } from '../../shared/anonymous/header/header.component';
import { SidebarComponent } from '../../shared/sidebar/sidebar.component';
import { PlacardComponent } from '../../components/placard/placard.component';
import { AuthService } from '../../service/auth.service';
import { ImageUploadComponent } from '../../components/image-upload/image-upload.component';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { fileValidator } from '../../modules/auth/register/register.component';
import { InputFieldComponent } from '../../components/controls/input-field/input-field.component';
import { BotinComponent } from '../../components/controls/botin/botin.component';
import { DataLoaderComponent } from '../../shared/data-loader/data-loader.component';

@Component({
  selector: 'app-user',
  standalone: true,
  imports: [ReactiveFormsModule, RouterOutlet, BotinComponent, DataLoaderComponent, InputFieldComponent, PlacardComponent, HeaderComponent, FooterComponent, SidebarComponent, ImageUploadComponent],
  templateUrl: './user.component.html',
  styleUrl: './user.component.scss'
})
export class UserComponent {

  authService = inject(AuthService)
  user = signal({ firstname: '', surname: '', passport: '', userType: '' })

  isLoading = signal<boolean>(false)
  showText = signal<boolean>(true)
  disabled = signal<boolean>(false)

  style: any = {
    'background-color' : '#be9d18',
    'color': 'black',
    'padding': '20px'
  }  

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

  errorMessages = 
  { 
    passwordRequired: 'Enter Pasword',
    passportRequired: 'Kindly upload your passport photograph',
    fileSizeExceeded: 'File maximum upload exceeded',
    invalidExtension: 'Only file types is allowed (png)'  
  }

  private readonly MAX_SIZE = 2097152; 
  private readonly ALLOWED_EXT = ['jpeg', 'jpg', 'png'];  

  firstTimer: FormGroup
  
  constructor() 
  { 
    this.userInfo()

    this.firstTimer = new FormGroup(
    {
      ninImage: new FormControl(null, fileValidator('ninRequired', this.MAX_SIZE, this.ALLOWED_EXT))
    })   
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
  
  ChangeOnButtonHoverIn()
  {
    this.style = {
      'background-color' : '#776005',
      'color': 'white',
      'padding': '20px'     
    }
  }

  ChangeOnButtonHoverOut()
  {
     this.style = {
      'background-color' : '#be9d18',
      'color': 'black',
      'padding': '20px'   
     } 
  }
  
  write()
  {

  }
  
  

}
