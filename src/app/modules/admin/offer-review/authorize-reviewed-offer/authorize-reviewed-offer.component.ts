import { Component, EventEmitter, inject, input, Output, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MakeSelection } from '../../../auth/register/register.component';
import { SelectComponent } from '../../../../components/controls/select/select.component';
import { BotinComponent } from '../../../../components/controls/botin/botin.component';
import { InputFieldComponent } from '../../../../components/controls/input-field/input-field.component';
import { ModalComponent } from '../../../../components/modal/modal.component';
import { TextAreaComponent } from '../../../../components/controls/text-area/text-area.component';
import { DataLoaderComponent } from '../../../../shared/data-loader/data-loader.component';
import { delay, of } from 'rxjs';
import { Store } from '@ngrx/store';
import AppState from '../../../../state/app.state';
import { ACT_ON_USER } from '../../../../state/actions/user.actions';

@Component({
  selector: 'app-authorize-reviewed-offer',
  standalone: true,
  imports: [ReactiveFormsModule, BotinComponent, DataLoaderComponent, InputFieldComponent, ModalComponent, TextAreaComponent, SelectComponent],
  templateUrl: './authorize-reviewed-offer.component.html',
  styleUrl: './authorize-reviewed-offer.component.scss'
})
export class AuthorizeReviewedOfferComponent {

   store = inject(Store<AppState>)
   @Output() close: EventEmitter<void> = new EventEmitter()


   title = signal<string>('Authorize Offer')
   isLoading = signal<boolean>(false)
   offer = input<string>('')

   rows: number = 4
   cols: number = 20
   value: string = ''

   style: any = {
     'background-color' : '#be9d18',
     'color': 'black',
     'padding': '20px'
   }

   options = signal([
     {  "_id": "accept", "name": "Accept"  },
     {  "_id": "decline", "name": "Decline"  },
   ])

   errorMessages = 
   {
     selectionRequired: 'Make Selection',
   }   

    authorizeForm: FormGroup;

    constructor() 
    { 
      this.authorizeForm = new FormGroup(
       {
         status: new FormControl('-1', [MakeSelection]),
         reason: new FormControl('')
       })   
    }
    
    write()
    {
      this.isLoading.set(true)
      if(this.authorizeForm.valid)
      {
       of(this.authorizeForm.value)
       .pipe(delay(1000))
       .subscribe(authorize => 
         {   
            const status: string = authorize['status']!                
            const reason: string  = authorize['reason']!
            this.store.dispatch(ACT_ON_USER({ offer: this.offer() }))
      }
       )
      } else {
         this.authorizeForm.markAllAsTouched()
      }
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

    closeModal()
    {
      this.close.emit()
    }      

}
