import { Component, signal } from '@angular/core';
import { InputFieldComponent } from '../../../components/controls/input-field/input-field.component';
import { FormGroup } from '@angular/forms';
import { LabelComponent } from '../../../components/controls/label/label.component';
import { BotinComponent } from '../../../components/controls/botin/botin.component';
import { NgStyle } from '@angular/common';
import { PageTittleComponent } from '../section/page-tittle/page-tittle.component';

@Component({
  selector: 'app-info',
  standalone: true,
  imports: [InputFieldComponent, LabelComponent, BotinComponent, NgStyle, PageTittleComponent],
  templateUrl: './info.component.html',
  styleUrl: './info.component.scss'
})
export class InfoComponent {

   title = signal<string>('Profile')
   
   heading: string = 'User Information'

   errorMessages = 
   { 
      firstNameRequired: 'Enter firstname', 
      surnameRequired: 'Enter surname', 
      phoneNumberRequired: 'Enter phone number',
      required: 'Enter email',
      email: 'Enter a valid email',
      selectionRequired: 'Make Selection'
   } 

   style = {
      'padding' : '3px 5px 3px 5px'
   }

  //  registerForm: FormGroup;

  closeModal()
  {

  }

}
