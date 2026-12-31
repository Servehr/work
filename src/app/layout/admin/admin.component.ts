import { NgClass, NgIf } from '@angular/common';
import { Component, inject, Input, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SidebarComponent } from '../../shared/admin/sidebar/sidebar.component';
import { HeaderComponent } from '../../shared/admin/header/header.component';
import { FooterComponent } from '../../shared/admin/footer/footer.component';
import { bootstrapList, bootstrapXLg } from '@ng-icons/bootstrap-icons';
import { NgIcon } from '@ng-icons/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import { InputFieldComponent } from '../../components/controls/input-field/input-field.component';
import { ImageUploadComponent } from '../../components/image-upload/image-upload.component';
import { BotinComponent } from '../../components/controls/botin/botin.component';
import { DataLoaderComponent } from '../../shared/data-loader/data-loader.component';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [RouterOutlet, NgIf, NgIcon, ImageUploadComponent, BotinComponent, DataLoaderComponent, NgClass, SidebarComponent, HeaderComponent, FooterComponent, ReactiveFormsModule, InputFieldComponent],
  templateUrl: './admin.component.html',
  styleUrl: './admin.component.scss'
})
export class AdminComponent {

  //  listenToMessage = inject(BroadcastChannel)
   

  openMobileNav : boolean = false;
  isLoading = signal<boolean>(false)
  disabled = signal<boolean>(false)

  style: any = {
    'background-color' : '#be9d18',
    'color': 'black',
    'padding': '20px'
  }  

  imageStyle: any = {
    'border-radius' : '20%'
  }
    
  @Input() toggleSideBar: boolean = true

  errorMessages = 
  { 
      
  }

  firstTimer: FormGroup

  constructor()
  {
    this.firstTimer = new FormGroup(
    {
      
    })
  }

  ngOnInit()
  {
  }

   OpenSideBar(status: any)
   {
     this.openMobileNav = status
   }

   CloseSideBar()
   {
     this.openMobileNav = false
   }

   getIt()
   {
     this.openMobileNav = false 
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
