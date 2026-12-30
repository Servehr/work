import { Component, computed, DestroyRef, EventEmitter, inject, Input, OnInit, Output, signal, TemplateRef } from '@angular/core';
import {
  createAngularTable,
  getCoreRowModel,
  ColumnDef,
  FlexRenderDirective,
  createColumnHelper,
  flexRenderComponent
} from '@tanstack/angular-table';
import { ModalComponent } from '../../../../../components/modal/modal.component';
import { DeleteComponent } from '../../../../../util/icons/delete/delete.component';
import { EditComponent } from '../../../../../util/icons/edit/edit.component';
import { bootstrapPlusCircleFill } from '@ng-icons/bootstrap-icons';
import { NgIcon } from '@ng-icons/core';
import { ReactiveFormsModule } from '@angular/forms';
import { Store } from '@ngrx/store';
import AppState from '../../../../../state/app.state';
import { InputFieldComponent } from '../../../../../components/controls/input-field/input-field.component';
import { BotinComponent } from '../../../../../components/controls/botin/botin.component';
import { RemoveComponent } from '../../../../../shared/remove/remove.component';
import { WriteStaffComponent } from '../write-staff/write-staff.component';
import { TakeActionOnStaffComponent } from '../../../../../shared/take-action-on-staff/take-action-on-staff.component';
import { AdministerComponentmponent } from './administer/administer.component';
import { BoteenComponent } from '../../../../../util/icons/boteen/boteen.component';
import { BotinContentComponent } from '../../../../../util/icons/botin-content/botin-content.component';
import { delay, take } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { getStaffs } from '../../../../../state/selectors/admin/user.selector';
import { STAFFS } from '../../../../../state/actions/user.actions';
import { LoaderComponent } from '../../../../../components/loader/loader.component';
import { UserAuthorizationComponent } from './user-authorization/user-authorization.component';
import { WithdrawRoleComponent } from './withdraw-role/withdraw-role.component';
import { DataLoaderComponent } from '../../../../../shared/data-loader/data-loader.component';
import { HyperlinkNavigateToComponent } from '../../../../../util/icons/hyperlink-navigate-to/hyperlink-navigate-to.component';
import { Router } from '@angular/router';

// 1. Define your data structure
type Person = { firstName: string; lastName: string; role: string, department: string }

const columnHelper = createColumnHelper<any>();

@Component({
  selector: 'app-staff',
  standalone: true,
  imports: [
              FlexRenderDirective, ModalComponent, NgIcon, ReactiveFormsModule, LoaderComponent, WithdrawRoleComponent, DataLoaderComponent,
              InputFieldComponent, BotinComponent, RemoveComponent, WriteStaffComponent, TakeActionOnStaffComponent, AdministerComponentmponent
           ],
  templateUrl: './staff.component.html',
  styleUrl: './staff.component.scss'
})
export class StaffComponent implements OnInit {

  private store = inject(Store<AppState>)
  private destroyRef = inject(DestroyRef)
  private router = inject(Router)

  @Input() title: string = ''
  @Input() buttonName: string = ''
  @Output() close: EventEmitter<void> = new EventEmitter()

  PageTitle: string = 'Staffs'

  isModalOpen: boolean = false
  isLoading: boolean = false
  message: string = ''
  statusCode!: number
  writeStaff = signal<boolean>(false)
  administring: boolean = false
  takeActionOnStaff: boolean = false
  withdrawRoleFromUser: boolean = false
  modalWidth: string = 'w-[750px]'
  addIcon: any = bootstrapPlusCircleFill
  dataToUpdate = signal<any>(null)
  style: any = {
   'background-color' : '#be9d18',
   'color': 'black',
   'padding': '20px'
  }

  boteenStyle: any = {
    'color': 'black',
    'border': '2px solid #3e4095',
    'border-radius': '10px'
  }
  linkCss: string = "text-black border-2 border-yellow-400 bg-gray-200 hover:bg-[#3e4095] hover:text-white text-[9px]"
  unLinkCss: string = "text-black border-2 bg-yellow-200 hover:bg-gray-600 hover:text-white"
  boteeName: string = 'Assign'
  lableName = signal<string>('Act')

  data = signal<any>([])  
  userToActOn = signal<string>("")
  withdrawUser = signal<{ user: string, roleId: string, roleName: string, passport: string }>({ user: '', roleId: '', roleName: '', passport: '' })
  fetchingData = signal<boolean>(false)
  authority = signal<{ user: string, roleId: string, roleName: string, passport: string }>({ user: '', roleId: '', roleName: '', passport: '' })
 
  
  async ngOnInit()
  {
    this.fetchingData.set(true)

    this.store.select(getStaffs)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((data: any) => 
      {
        if(data) 
        {
          this.data.set(data);
          this.fetchingData.set(false);
        }
      }); 

      this.store.dispatch(STAFFS())  
  }

  onConfirm = () => 
  {
     
  } 

  columns: ColumnDef<any>[] = [
    {
       accessorKey: 'firstname',
       header: 'First Name',
       cell: (context) => 
       {
         return context?.row?.original?.firstname?.charAt(0).toUpperCase() + context?.row?.original?.firstname?.slice(1).toLowerCase()
       }
    },
    {
       accessorKey: 'surname',
       header: 'Last Name',
       cell: (context) => 
       {
         return context?.row?.original?.surname?.charAt(0).toUpperCase() + context?.row?.original?.surname?.slice(1).toLowerCase()
       }
    },
    {
       accessorKey: 'status',
       header: 'Status',
       cell: (context) => 
       {
         return context?.row?.original?.status?.charAt(0).toUpperCase() + context?.row?.original?.status?.slice(1).toLowerCase()
       }
    },
    {
       accessorKey: 'phone',
       header: 'Mobile Phone'
    },
    {
       accessorKey: 'email',
       header: 'Email Address'
    },
    {
       accessorKey: 'department',
       header: 'Department',
       cell: (context) => {
          return context?.row?.original?.department?.name ? context?.row?.original?.department?.name?.charAt(0).toUpperCase() + context?.row?.original?.department?.name?.slice(1).toLowerCase() : 'Pending'
       }
    },
    {
       accessorKey: 'role',
       header: 'Role',
       cell: (context) => {
          return context?.row?.original?.role?.name ? context?.row?.original?.role?.name?.charAt(0).toUpperCase() + context?.row?.original?.role?.name?.slice(1).toLowerCase() : 'Pending'
       }
    },
    {
       accessorKey: 'assign',
       header: 'Administer',
       cell: (context) => 
       {
          return flexRenderComponent(
            UserAuthorizationComponent, {
              inputs: {
                value: context.cell.getValue<any>(),
              },
              outputs: {
                clickEvent: (cellData) => {
                  this.authorize(cellData)
                }
              }
            }
          )
       }
    },
    {
       accessorKey: 'edit',
       header: 'Edit',
       cell: (context) => {

         return flexRenderComponent(
            EditComponent, {
              inputs: {
                value: context.getValue<string>(),
              },
              outputs: {
                clickEvent: (cellData) => 
                { 
                  this.change(cellData)
                }
              }
            }
         )
       }        
    },
    {
      accessorKey: 'act',
      header: 'Take Action',
      cell: (context) => 
      {
        return flexRenderComponent(
           BotinContentComponent, 
           {
             inputs: {
               value: context.cell.renderValue(),
               labelName: this.lableName()
             },
             outputs: {
               clickEvent: (data) => this.actOnUser(data)
             }
           }
        )
       }       
    },
    {
      accessorKey: 'view',
      header: '...',
      cell: (context) => 
      {
        const rowId: any = context.row.original?.view
        const path: string = `/admin/profile/${rowId}`
        const text: string = 'view user detail'

        return flexRenderComponent (
          HyperlinkNavigateToComponent, {
            inputs: {
              value: { path, text}
            },
            outputs: {
              clickEvent: (path: string) => 
              {
                this.goTo(path)
              }
            }
          }
        )
       }       
    }
  ]

  // 4. Create the table instance
  table = createAngularTable(() => ({
    data: this.data(),
    columns: this.columns,
    getCoreRowModel: getCoreRowModel(),
  }))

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
    this.writeStaff.set(true)
  }  

  takeAction(data: string)
  {
     this.takeActionOnStaff = true
  }

  closeWriteStff = () => 
  {
     this.writeStaff.set(false)
  }

  handleClick(value: string): void 
  {
    this.title = 'Update ...'
    this.buttonName = 'Save'
    this.isModalOpen = true
  } 

  change(data: any): void 
  {
    this.buttonName = 'Update'
    this.dataToUpdate.set(data?.id)
    console.log(this.dataToUpdate())
    this.writeStaff.set(true)
  }  

  actOnUser(data: any): void 
  {
    this.userToActOn.set(data?.user)
    this.takeActionOnStaff = true
  }

  authorize(data: any)
  {
    if(data?.roleId === 'withdraw')
    {
       this.withdrawUser.set(data)
       this.withdrawRoleFromUser = true
    } else {
       this.authority.set(data)
       this.administring = true
    }
  }

  goTo(path: string)
  {
    this.router.navigate([path])
  }


}




