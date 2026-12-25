import { Component, EventEmitter, inject, input, Input, OnInit, Output, signal, SimpleChanges } from '@angular/core';
import { SelectComponent } from '../../components/controls/select/select.component';
import { BotinComponent } from '../../components/controls/botin/botin.component';
import { Store } from '@ngrx/store';
import AppState from '../../state/app.state';
import { getResponseMessage, getSpinnerStatus } from '../../state/selectors/spinner.selector';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MakeSelection } from '../../modules/auth/register/register.component';
import { ImageComponent } from '../../components/controls/image/image.component';
import { NgClass } from '@angular/common';
import { SetErrorMessage, SetLoadingStatus } from '../../state/actions/spinner.action';
import { delay, of } from 'rxjs';
import { USER_RESTRICTION } from '../../state/actions/user.actions';

@Component({
  selector: 'app-take-action-on-staff',
  standalone: true,
  imports: [NgClass, SelectComponent, BotinComponent, ReactiveFormsModule, ImageComponent],
  templateUrl: './take-action-on-staff.component.html',
  styleUrl: './take-action-on-staff.component.scss'
})
export class TakeActionOnStaffComponent implements OnInit {

   private store = inject(Store<AppState>)

  imageStyle: any = {
    'border-radius' : '20%'
  }

  height = input<any>(40)
  width = input<any>(40)
  
  // @Input()
  // height: number = 400

  // @Input()
  // width: number = 400
  
  @Input()
  alt: string = 'user-image'
 
  @Input()
  src: string = '../../../../../man.jpg'

   @Input() title: string = ''
   @Input() buttonName: string = ''
   @Output() close: EventEmitter<void> = new EventEmitter()
    
   actions:{ _id: string, name: string }[] = 
   [
      { _id: 'suspend', name:'Suspend' },
      { _id: 'exit', name: 'Exit' },
      { _id: 'sack', name:'Sack' },
      { _id: 'relieve', name:'relieve' },
      { _id: 'active', name:'Activate' },
   ]
    
   pageTitle: string = ''
   authority = input<{ user: string, roleId: string, roleName: string, passport: string }>({ user: '', roleId: '', roleName: '', passport: '' })
   writeStaff: boolean = false
   value: string = '-1'
   isLoading: boolean = false
   message: string = ''
   statusCode!: number
   userToActOn = input<string>('')
   style: any = {
     'background-color' : '#be9d18',
     'color': 'black',
     'padding': '20px'
   }
  
   errorMessages = 
   { 
      selectionRequired: 'Select an action to perform'
   }
   
   actionForm: FormGroup

   constructor()
   {
      this.actionForm = new FormGroup(
        {
          action: new FormControl('-1', [MakeSelection]),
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
     this.store.select(getSpinnerStatus).subscribe((data: any) => {
      //  this.isLoading = status
      if(data?.loader?.page === 'user-administration')
      {
        this.closeModal()
        this.isLoading = data?.loader?.loading;
      }
     })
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
    

  writeCategory()
  {
    
  }

  write()
  {
    this.isLoading = true
    this.store.dispatch(SetLoadingStatus({ loader: { loading: true, statusCode: 0 }}))
    if(this.actionForm.valid)
    {
  
      of(this.actionForm.value)
      .pipe(delay(1000))
      .subscribe(action => 
        {   
          const status = action['action']
          this.store.dispatch(USER_RESTRICTION({ user: this.userToActOn(), status: status }))
        }
      )
    } else {
      this.actionForm.markAllAsTouched()
      this.store.dispatch(SetLoadingStatus({ loader: { loading: false, statusCode: 0 }}))
      this.isLoading = false
      this.store.dispatch(SetErrorMessage({ msg: this.message, statusCode: 400, operation: "user-onboarding"  }))
    }
  }

  ngOnChanges(changes: SimpleChanges): void 
  {
    // console.log(changes['userToActOn'])
  }  

}
