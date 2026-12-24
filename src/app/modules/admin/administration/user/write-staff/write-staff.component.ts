import { Component, DestroyRef, EventEmitter, inject, input, Input, OnInit, Output, signal, SimpleChanges } from '@angular/core';
import { FormGroup, FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { Store } from '@ngrx/store';
import { of, delay } from 'rxjs';
import { SetLoadingStatus, SetErrorMessage } from '../../../../../state/actions/spinner.action';
import AppState from '../../../../../state/app.state';
import { getResponseMessage, getSpinnerStatus } from '../../../../../state/selectors/spinner.selector';
import { artisanNameRequired, artisanDescriptionRequired } from '../../../management/artisan/write-artisan/write-artisan.component';
import { RouterModule } from '@angular/router';
import { BotinComponent } from '../../../../../components/controls/botin/botin.component';
import { InputFieldComponent } from '../../../../../components/controls/input-field/input-field.component';
import { ModalComponent } from '../../../../../components/modal/modal.component';
import { FirstnameRequired, MakeSelection, PhoneRequired, SurnameRequired } from '../../../../auth/register/register.component';
import { SelectComponent } from '../../../../../components/controls/select/select.component';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { getAllDepartment, getDeptRoles } from '../../../../../state/selectors/admin/management/department.selector';
import { DEPARTMENTS_ROLES, START_DEPARTMENT } from '../../../../../state/actions/management/department.actions';
import { LoaderComponent } from '../../../../../components/loader/loader.component';
import { STAFF_CREATION } from '../../../../../state/actions/user.actions';

@Component({
  selector: 'app-write-staff',
  standalone: true,
  imports: [RouterModule, ReactiveFormsModule, LoaderComponent, BotinComponent, InputFieldComponent, ModalComponent, SelectComponent],
  templateUrl: './write-staff.component.html',
  styleUrl: './write-staff.component.scss'
})
export class WriteStaffComponent implements OnInit {

   private store = inject(Store<AppState>)
   private destroyRef = inject(DestroyRef);

   @Input() title: string = ''
   @Input() buttonName: string = ''
   @Output() close: EventEmitter<void> = new EventEmitter()
    
   departments:{ _id: string, name: string }[] = []
    
   pageTitle: string = ''
   writeStaff: boolean = false
   openWriteStaff = input<boolean>(false)
   fetchingData = signal<boolean>(false)
   value: string = '-1'
   isLoading = signal<boolean>(false)
   message: string = ''
   statusCode!: number
   style: any = {
     'background-color' : '#be9d18',
     'color': 'black',
     'padding': '20px'
   }
  
   errorMessages = 
   { 
      firstNameRequired: 'Enter firstname', 
      surnameRequired: 'Enter surname', 
      phoneNumberRequired: 'Enter phone number',
      passwordLength: 'Minimum password length is 8',
      required: 'Enter email',
      email: 'Enter a valid email'
   } 

   staffForm: FormGroup

   constructor()
   {
      this.staffForm = new FormGroup(
        {
          firstname: new FormControl('', [FirstnameRequired]),
          surname: new FormControl('', [SurnameRequired]),
          phoneNumber: new FormControl('', [PhoneRequired]),
          email: new FormControl('', [Validators.required]),
          department: new FormControl('-1', [MakeSelection]),
        }
      ) 
      this.store.select(getResponseMessage).subscribe((data) => 
      {
        const { statusCode, msg } = data.response
         this.message = msg
         this.statusCode = statusCode
      })

   }

   ngOnInit(): void 
   {
      this.store.select(getSpinnerStatus)
         .pipe(takeUntilDestroyed(this.destroyRef))
         .subscribe((data: any) => 
         {
            if(data?.loader?.page === 'create-staff')
            {
              this.closeModal()
              this.isLoading.set(data?.loader?.loading);
            }
         });

      this.store.select(getAllDepartment)
         .pipe(delay(500), takeUntilDestroyed(this.destroyRef))
         .subscribe((data: any) => 
         {
            if(data) 
            {
              this.departments = data?.departments;
              this.fetchingData.set(false);
            }
         });   
   }

   ngOnChanges(changes: SimpleChanges): void 
   {
     this.fetchingData.set(true)
     if(changes['openWriteStaff'] && changes['openWriteStaff']['currentValue'] === true)
     {
       this.store.dispatch(START_DEPARTMENT({ page: 1, limit: 100 }))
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

    wrteCategory()
    {

    }

    closeModal()
    {
       this.close.emit()
    }
    
    write = async () => 
    {
      this.store.dispatch(SetLoadingStatus({ loader: { loading: true, statusCode: 0, page: 'processing-page' }}))
      if(this.staffForm.valid)
      {
        this.isLoading.set(true)
        of(this.staffForm.value)
        .pipe(delay(1000))
        .subscribe(staff => 
          {
            const firstname = staff['firstname']!
            const surname = staff['surname']!   
            const phone = staff['phoneNumber']!
            const email = staff['email']!
            const department = staff['department']!

            let user = {
               firstname, surname, phone, email, department
            }
            this.isLoading.set(false)
            this.store.dispatch(STAFF_CREATION({ user: user }))
          }
        )
      } else {
         this.staffForm.markAllAsTouched()
         this.store.dispatch(SetLoadingStatus({ loader: { loading: false, statusCode: 0 }}))
         this.message = "Attend to all fields"
         this.store.dispatch(SetErrorMessage({ msg: this.message, statusCode: 400, operation: "authenticate-user"  }))
      }     
    }

}
