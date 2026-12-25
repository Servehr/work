import { Component, computed, DestroyRef, EventEmitter, inject, input, Input, OnInit, Output, signal, SimpleChanges, TemplateRef } from '@angular/core';
import {
  createAngularTable,
  getCoreRowModel,
  ColumnDef,
  FlexRenderDirective,
  createColumnHelper,
  flexRenderComponent
} from '@tanstack/angular-table';
import { ModalComponent } from '../../../../../../components/modal/modal.component';
import { DeleteComponent } from '../../../../../../util/icons/delete/delete.component';
import { EditComponent } from '../../../../../../util/icons/edit/edit.component';
import { bootstrapPlusCircleFill } from '@ng-icons/bootstrap-icons';
import { NgIcon } from '@ng-icons/core';
import { FormGroup, FormControl, ReactiveFormsModule, AbstractControl, ValidationErrors } from '@angular/forms';
import { getResponseMessage, getSpinnerStatus } from '../../../../../../state/selectors/spinner.selector';
import { artisanNameRequired, artisanDescriptionRequired } from '../../../../management/artisan/write-artisan/write-artisan.component';
import { Store } from '@ngrx/store';
import AppState from '../../../../../../state/app.state';
import { InputFieldComponent } from '../../../../../../components/controls/input-field/input-field.component';
import { BotinComponent } from '../../../../../../components/controls/botin/botin.component';
import { RemoveComponent } from '../../../../../../shared/remove/remove.component';
import { WriteStaffComponent } from '../../write-staff/write-staff.component';
import { TakeActionOnStaffComponent } from '../../../../../../shared/take-action-on-staff/take-action-on-staff.component';
import { ImageComponent } from '../../../../../../components/controls/image/image.component';
import { NgClass } from '@angular/common';
import { SelectComponent } from '../../../../../../components/controls/select/select.component';
import { LoaderComponent } from '../../../../../../components/loader/loader.component';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { delay, of } from 'rxjs';
import { getAllRole } from '../../../../../../state/selectors/admin/management/role.selector';
import { START_ROLE } from '../../../../../../state/actions/management/role.actions';
import { SetErrorMessage, SetLoadingStatus } from '../../../../../../state/actions/spinner.action';
import { ADMINSITER_USER } from '../../../../../../state/actions/user.actions';
import { DataLoaderComponent } from '../../../../../../shared/data-loader/data-loader.component';


export const RoleRequired = (control: AbstractControl): ValidationErrors | null => 
{
   return control.value?.length === 0 || control.value === '-1' ? { roleRequired : 'roleRequired' } :  null
}

// 1. Define your data structure
type Person = { firstName: string; lastName: string; role: string, department: string }

const columnHelper = createColumnHelper<any>();

@Component({
  selector: 'app-administer',
  standalone: true,
  imports: [
              FlexRenderDirective, ModalComponent, NgIcon, ReactiveFormsModule, NgClass, LoaderComponent, DataLoaderComponent, 
              InputFieldComponent, ImageComponent, BotinComponent, RemoveComponent, WriteStaffComponent, TakeActionOnStaffComponent, SelectComponent
           ],
  templateUrl: './administer.component.html',
  styleUrl: './administer.component.scss'
})
export class AdministerComponentmponent  implements OnInit {

  private store = inject(Store<AppState>)
  private destroyRef = inject(DestroyRef);

  imageStyle: any = {
    'border-radius' : '20%'
  }

  @Input()
  height: number = 400

  @Input()
  width: number = 400
  
  @Input()
  alt: string = 'company-logo'
 
  @Input()
  src: string = '../../../../../man.jpg'

  @Input() title: string = ''
  @Input() buttonName: string = ''
  @Output() close: EventEmitter<void> = new EventEmitter()

  PageTitle: string = 'Users'

  isModalOpen: boolean = false
  isLoading: boolean = false
  fetchingData = signal<boolean>(false)
  message: string = ''
  value: string = ''
  statusCode!: number
  writeStaff: boolean = false
  takeActionOnStaff: boolean = false
  modalWidth: string = 'w-[900px]'
  addIcon: any = bootstrapPlusCircleFill
  style: any = {
   'background-color' : '#be9d18',
   'color': 'black',
   'padding': '20px'
  }
  data = signal<any>(null)

  authority = input<{ user: string, roleId: string, roleName: string, passport: string }>({ user: '', roleId: '', roleName: '', passport: '' })
  
  errorMessages = 
  { 
    roleRequired: 'Select role'
  } 

  administerForm: FormGroup

  constructor()
  {
    this.administerForm = new FormGroup(
     {
       role: new FormControl('-1', [RoleRequired])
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
        if(data?.loader?.page)
        {
          this.closeModal()
          this.isLoading = data?.loader?.loading;
        }
      });
  
    this.store.select(getAllRole)
      .pipe(delay(500), takeUntilDestroyed(this.destroyRef))
      .subscribe((data: any) => 
      {
        if(data) 
        {
          this.data.set(data?.roles)
          this.fetchingData.set(false);
        }
      });

    this.store.dispatch(START_ROLE({ page: Number(1), limit: Number(100) }))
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
    if(this.administerForm.valid)
    {
  
      of(this.administerForm.value)
      .pipe(delay(1000))
      .subscribe(administerPosition => 
        {   
          const role = administerPosition['role']
          this.store.dispatch(ADMINSITER_USER({ user: this.authority()?.user, role: role }))
        }
      )
    } else {
      this.administerForm.markAllAsTouched()
      this.store.dispatch(SetLoadingStatus({ loader: { loading: false, statusCode: 0 }}))
      this.isLoading = false
      this.store.dispatch(SetErrorMessage({ msg: this.message, statusCode: 400, operation: "user-onboarding"  }))
    }
  }

  ngOnChanges(changes: SimpleChanges): void 
  {
    if(changes['authority'])
    {
      if(this.authority()?.roleName)
      {
        this.value = this.authority()?.roleId
      } else {
        this.value = '-1'
      }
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
  
  userToggle = (status: string) => 
  {
    this.title = status
    this.buttonName = 'Save'
    this.writeStaff = true
  }  

  handleClick(value: string): void 
  {
    this.title = 'Update ...'
    this.buttonName = 'Save'
    this.isModalOpen = true
  }  

  change(value: any): void 
  {
     this.isModalOpen = true
  }  


}




