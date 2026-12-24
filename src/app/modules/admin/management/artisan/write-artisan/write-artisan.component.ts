import { AfterViewInit, Component, effect, EventEmitter, inject, input, Input, OnInit, Output, signal, SimpleChanges } from '@angular/core';
import { Store } from '@ngrx/store';
import AppState from '../../../../../state/app.state';
import { getResponseMessage, getSpinnerStatus } from '../../../../../state/selectors/spinner.selector';
import { AbstractControl, FormControl, FormGroup, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { BotinComponent } from '../../../../../components/controls/botin/botin.component';
import { InputFieldComponent } from '../../../../../components/controls/input-field/input-field.component';
import { ModalComponent } from '../../../../../components/modal/modal.component';
import { SetErrorMessage, SetLoadingStatus } from '../../../../../state/actions/spinner.action';
import { delay, of } from 'rxjs';
import { TextAreaComponent } from '../../../../../components/controls/text-area/text-area.component';
import { CREATE_ARTISAN, UPDATE_ARTISAN } from '../../../../../state/actions/management/artisan.actions';

export const artisanNameRequired = (control: AbstractControl): ValidationErrors | null => 
{
   return control.value?.length === 0 || control.value === null ? { artisanNameRequired : 'artisanNameRequired' } :  null
}

export const artisanDescriptionRequired = (control: AbstractControl): ValidationErrors | null => 
{
   return control.value?.length === 0 || control.value === null ? { artisanDescriptionRequired : 'artisanDescriptionRequired' } :  null
}

@Component({
  selector: 'app-write-artisan',
  standalone: true,
  imports: [RouterModule, ReactiveFormsModule, BotinComponent, InputFieldComponent, ModalComponent, TextAreaComponent],
  templateUrl: './write-artisan.component.html',
  styleUrl: './write-artisan.component.scss'
})
export class WriteArtisanComponent implements OnInit {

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

    
   pageTitle: string = ''
   isLoading: boolean = false
   message: string = ''
   statusCode!: number
   style: any = {
     'background-color' : '#be9d18',
     'color': 'black',
     'padding': '20px'
   }

   rows: number = 7
   cols: number = 20
  
   errorMessages = 
   { 
      artisanNameRequired: 'Enter artisan name', 
      artisanDescriptionRequired: 'Write a note about artisan to be created'
   } 

   artisanForm: FormGroup

   constructor()
   {
      this.artisanForm = new FormGroup(
        {
          artisanName: new FormControl(null, [artisanNameRequired]),
          artisanDescription: new FormControl(null, [artisanDescriptionRequired])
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
            this.artisanForm.get('artisanName')?.setValue(this.dataToUpdate()?.data?.name)
            this.artisanForm.get('artisanDescription')?.setValue(this.dataToUpdate()?.data?.description)
         } else {
            this.artisanForm.get('artisanName')?.setValue("")
            this.artisanForm.get('artisanDescription')?.setValue("")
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

    closeModal()
    {
      this.artisanForm.reset()
      this.artisanForm.get('artisanName')?.setValue("")
      this.artisanForm.get('artisanDescription')?.setValue("")
      this.close.emit()
    }    
    
    write = async () => 
    {
      this.store.dispatch(SetLoadingStatus({ loader: { loading: true, statusCode: 0 }}))
      if(this.artisanForm.valid === true)
      {
        of(this.artisanForm.value)
        .pipe(delay(1000))
        .subscribe(categ => 
          {
            if(this.dataToUpdate().id !== "")
            {                
               const artisanName = categ['artisanName']!
               const artisanDescription = categ['artisanDescription']!
               this.store.dispatch(UPDATE_ARTISAN({ artisan: this.dataToUpdate().id, name: artisanName, description: artisanDescription, page: Number(this.currentPage()), perPage: Number(this.perPage()) }))
            } else {              
               const artisanName = categ['artisanName']!
               const artisanDescription = categ['artisanDescription']!
               this.store.dispatch(CREATE_ARTISAN({ name: artisanName, description: artisanDescription, page: Number(this.currentPage()), perPage: Number(this.perPage()) }))
            }
          }
        )
      } else {
         this.artisanForm.markAllAsTouched()  
         this.message = "Attend to all fields"
         this.store.dispatch(SetErrorMessage({ msg: this.message, statusCode: 400, operation: "authenticate-user"  }))
      }     
    }
 

}
