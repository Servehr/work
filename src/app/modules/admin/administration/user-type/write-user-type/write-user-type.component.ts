import { Component, effect, EventEmitter, inject, Input, input, Output, signal, SimpleChanges } from '@angular/core';
import { Store } from '@ngrx/store';
import AppState from '../../../../../state/app.state';
import { AbstractControl, FormControl, FormGroup, ReactiveFormsModule, ValidationErrors } from '@angular/forms';
import { getResponseMessage, getSpinnerStatus } from '../../../../../state/selectors/spinner.selector';
import { SetErrorMessage, SetLoadingStatus } from '../../../../../state/actions/spinner.action';
import { delay, of } from 'rxjs';
import { CREATE_USER_TYPE, UPDATE_USER_TYPE } from '../../../../../state/actions/administration/user-type.actions';
import { RouterModule } from '@angular/router';
import { BotinComponent } from '../../../../../components/controls/botin/botin.component';
import { InputFieldComponent } from '../../../../../components/controls/input-field/input-field.component';
import { TextAreaComponent } from '../../../../../components/controls/text-area/text-area.component';
import { ModalComponent } from '../../../../../components/modal/modal.component';


export const userTypeNameRequired = (control: AbstractControl): ValidationErrors | null => 
{
   return control.value?.length === 0 || control.value === null ? { userTypeNameRequired : 'userTypeNameRequired' } :  null
}

export const userTypeDescriptionRequired = (control: AbstractControl): ValidationErrors | null => 
{
   return control.value?.length === 0 || control.value === null ? { userTypeDescriptionRequired : 'userTypeDescriptionRequired' } :  null
}

@Component({
  selector: 'app-write-user-type',
  standalone: true,
  imports: [RouterModule, ReactiveFormsModule, BotinComponent, InputFieldComponent, ModalComponent, TextAreaComponent ],
  templateUrl: './write-user-type.component.html',
  styleUrl: './write-user-type.component.scss'
})
export class WriteUserTypeComponent {

   private store = inject(Store<AppState>)

   @Input() title: string = ''
   @Input() buttonName: string = ''
   @Output() close: EventEmitter<void> = new EventEmitter()

   dataToUpdate = input<any>(null)
   currentPage = input<number>()
   perPage = input<number>()
   placeholder: string = ''

   id = signal<string>('')
   name = signal<string>('')
   description = signal<string>('')   

   rows: number = 7
   cols: number = 20
    
   pageTitle: string = ''
   isLoading: boolean = false
   message: string = ''
   statusCode!: number
   style: any = {
     'background-color' : '#be9d18',
     'color': 'black',
     'padding': '20px'
   }
  
   errorMessages = 
   { 
     userTypeNameRequired: 'Enter department name', 
     userTypeDescriptionRequired: 'Write a note about department to be created'
   } 

   userTypeForm: FormGroup

   constructor()
   {
      this.userTypeForm = new FormGroup(
        {
          userTypeName: new FormControl('', [userTypeNameRequired]),
          userTypeDescription: new FormControl('', [userTypeDescriptionRequired])
        }
      ) 
      this.store.select(getResponseMessage).subscribe((data) => 
      {
        const { statusCode, msg } = data.response
         this.message = msg
         this.statusCode = statusCode
      })

      effect(() => 
      {
         if(this.dataToUpdate())
         {
            this.name.set(this.dataToUpdate()?.data?.name)
            this.userTypeForm.get('userTypeName')?.setValue(this.dataToUpdate()?.data?.name)
            this.userTypeForm.get('userTypeDescription')?.setValue(this.dataToUpdate()?.data?.description)
         } else {
            this.userTypeForm.get('userTypeName')?.setValue("")
            this.userTypeForm.get('userTypeDescription')?.setValue("")
         }
      }, { allowSignalWrites: true })  
   }
   
      ngOnInit(): void 
      {
        this.store.select(getSpinnerStatus).subscribe((data: any) => 
         {
           this.isLoading = data?.loader?.loading
           if(!data?.loader?.loading)
           {
             this.closeModal()
           }
         }
        )
      }
   
     ngOnChanges(changes: SimpleChanges)
     {
      if(!changes['dataToUpdate'])
      {
        this.name.set(this.dataToUpdate()?.data?.name)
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
   
    writeDepartment()
    {
   
    }

    closeModal()
    {
      this.userTypeForm.reset()
      this.userTypeForm.get('userTypeName')?.setValue("")
      this.userTypeForm.get('userTypeDescription')?.setValue("")
      this.close.emit()
    }
        
    write = async () => 
    {
       this.store.dispatch(SetLoadingStatus({ loader: { loading: true, statusCode: 0 }}))
       if(this.userTypeForm.valid === true)
       {
          of(this.userTypeForm.value)
          .pipe(delay(1000))
          .subscribe(userSet => 
           {
             if(this.dataToUpdate().id !== "")
             {                
               const userTypeName = userSet['userTypeName']!
               const userTypeDescription = userSet['userTypeDescription']!
               this.store.dispatch(UPDATE_USER_TYPE({ userType: this.dataToUpdate().id, name: userTypeName, description: userTypeDescription, page: Number(this.currentPage()), perPage: Number(this.perPage()) }))
             } else {              
                const userTypeName = userSet['userTypeName']!
                const userTypeDescription = userSet['userTypeDescription']!
                this.store.dispatch(CREATE_USER_TYPE({ name: userTypeName, description: userTypeDescription, page: Number(this.currentPage()), perPage: Number(this.perPage()) }))
             }
           }
         )
       } else {
          this.userTypeForm.markAllAsTouched()
          this.store.dispatch(SetLoadingStatus({ loader: { loading: false, statusCode: 0 }}))
          this.message = "Attend to all fields"
          this.store.dispatch(SetErrorMessage({ msg: this.message, statusCode: 400, operation: "write-department"  }))
       }     
    }   

   

}
