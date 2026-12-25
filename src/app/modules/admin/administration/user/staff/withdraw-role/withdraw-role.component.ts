import { NgClass } from "@angular/common"
import { Component, OnInit, inject, input, Input, Output, EventEmitter, SimpleChanges } from "@angular/core"
import { ReactiveFormsModule, FormGroup, FormControl } from "@angular/forms"
import { Store } from "@ngrx/store"
import { of, delay } from "rxjs"
import { BotinComponent } from "../../../../../../components/controls/botin/botin.component"
import { ImageComponent } from "../../../../../../components/controls/image/image.component"
import { SelectComponent } from "../../../../../../components/controls/select/select.component"
import { SetLoadingStatus, SetErrorMessage } from "../../../../../../state/actions/spinner.action"
import { USER_RESTRICTION, WITHDRAW_USER } from "../../../../../../state/actions/user.actions"
import AppState from "../../../../../../state/app.state"
import { getResponseMessage, getSpinnerStatus } from "../../../../../../state/selectors/spinner.selector"
import { MakeSelection } from "../../../../../auth/register/register.component"


@Component({
  selector: 'app-withdraw-role',
  standalone: true,
  imports: [NgClass, SelectComponent, BotinComponent, ReactiveFormsModule, ImageComponent],
  templateUrl: './withdraw-role.component.html',
  styleUrl: './withdraw-role.component.scss'
})
export class WithdrawRoleComponent implements OnInit {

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
    
   pageTitle: string = ''
   withdrawUser = input<{ user: string, roleId: string, roleName: string, passport: string }>({ user: '', roleId: '', roleName: '', passport: '' })
   writeStaff: boolean = false
   value: string = '-1'
   isLoading: boolean = false
   message: string = ''
   statusCode!: number
   userToWithdraw = input<string>('')

   style: any = {
     'background-color' : '#be9d18',
     'color': 'black',
     'padding': '20px'
   }

   
   withdraw: FormGroup

   constructor()
   {
      this.withdraw = new FormGroup(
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
     this.store.dispatch(WITHDRAW_USER({ user: this.withdrawUser().user }))
   }

   ngOnChanges(changes: SimpleChanges): void 
   {
    
   }  

}

