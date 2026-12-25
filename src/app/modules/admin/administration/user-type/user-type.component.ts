import { Component, computed, effect, signal, TemplateRef } from '@angular/core';
import {
  createAngularTable,
  getCoreRowModel,
  ColumnDef,
  FlexRenderDirective,
  createColumnHelper,
  flexRenderComponent
} from '@tanstack/angular-table';
import { WriteUserTypeComponent } from './write-user-type/write-user-type.component';
import { RemoveUserTypeComponent } from './remove-user-type/remove-user-type.component'
import { LoaderComponent } from '../../../../components/loader/loader.component';
import { PaginationComponent } from '../../../../components/pagination/pagination.component';
import { ModalComponent } from '../../../../components/modal/modal.component';
import { NgIcon } from '@ng-icons/core';
import { bootstrapPlusCircleFill } from '@ng-icons/bootstrap-icons';
import { Store } from '@ngrx/store';
import AppState from '../../../../state/app.state';
import { DeleteComponent } from '../../../../util/icons/delete/delete.component';
import { EditComponent } from '../../../../util/icons/edit/edit.component';
import { START_USER_TYPE } from '../../../../state/actions/administration/user-type.actions';
import { sleepWait } from '../../../../util/sleep';
import { getSpinnerStatus } from '../../../../state/selectors/spinner.selector';
import { getAllSetOfUser } from '../../../../state/selectors/admin/administrator/user-type.selector';
import { DataLoaderComponent } from '../../../../shared/data-loader/data-loader.component';

@Component({
  selector: 'app-user-type',
  standalone: true,
  imports: [
              FlexRenderDirective, ModalComponent, NgIcon, DataLoaderComponent, 
              WriteUserTypeComponent, RemoveUserTypeComponent, PaginationComponent,
              LoaderComponent
            ],  
  templateUrl: './user-type.component.html',
  styleUrl: './user-type.component.scss'
})
export class UserTypeComponent {

  PageTitle: string = 'User Set'
  buttonName: string = ''
  writeUserType: boolean = false
  addIcon: any = bootstrapPlusCircleFill
  isLoading = signal<boolean>(false)
  dataToUpdate = signal<any>(null)
  removeData = signal<any>(null)

  isModalOpen: boolean = false
  title: string = ''
  modalWidth: string = 'w-[700px]'

  // pagination
  currentPage = signal<number>(1)
  perPage  = signal<number>(10)
  totalPages = signal<number>(5)
  totalDocs =  signal<number>(10)
  hasNextPage =  signal<boolean>(true)
  hasPrevPage =  signal<boolean>(true)

  data = signal<any>([])

  constructor(private store: Store<AppState>){} 

  async ngOnInit()
  {
    this.store.dispatch(START_USER_TYPE({ page: Number(this.currentPage()), limit: Number(this.perPage()) }))
    this.isLoading.set(true)    
    this.buttonName = 'Save'
    await sleepWait(500)
    this.store.select(getSpinnerStatus).subscribe((data: any) => 
    {
      this.isLoading.set(data?.loader?.loading)
      if(!data?.loader?.loading)
      {
        this.isModalOpen = false
        this.isLoading.set(data?.loader?.loading)
      }
    }) 

    this.store.select(getAllSetOfUser).subscribe((data: any) => 
    {
      this.isLoading.set(false)
      this.data.set(data?.user_type)
      this.currentPage.set(data?.user_type?.pagination?.currentPage)
      this.totalPages.set(data?.user_type?.pagination?.totalPages)
      this.hasPrevPage.set(data?.user_type?.pagination?.hasPrevPage)
      this.hasNextPage.set(data?.user_type?.pagination?.hasNextPage)
    })    
  }   

  ToggleWithTitle = (status: string) => 
  {
    this.title = status
    this.buttonName = 'Save'
    this.writeUserType = true
  }

  onConfirm = () => 
  {
     
  } 

  columns: ColumnDef<any>[] = [
    {
       accessorKey: 'name',
       header: 'department'
    },
    {
       accessorKey: 'description',
       header: 'About User Set'
    },
    {
       accessorKey: 'change',
       header: '',
       cell: (context) => {
        
         const name: string = context.row.getValue('name')
         const description: string = context.row.getValue('description')
         const rowData: any =  { name, description }

         return flexRenderComponent(
            EditComponent, {
              inputs: {
                value: context.getValue<string>(),
                data: rowData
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
       accessorKey: 'remove',
       header: '',
       cell: (context,) => {
         return flexRenderComponent(
            DeleteComponent, {
              inputs: {
                value: context.getValue<string>()
              },
              outputs: {
                clickEvent: (value) => this.remove(value)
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

  callOut = () => 
  {
      alert("Yeah!! Good")
  }

  handleClick(value: string, action: string): void 
  {
     if(action === 'update')
     {
        this.title = 'Update User Set'
        this.buttonName = 'Update'
        this.ToggleWithTitle(this.title)
     } else {
        this.isModalOpen = true
     }
  } 
  
  writeUser = () => 
  {
    this.dataToUpdate.set({ id: "", data: { name: '', description: '' } })
    this.writeUserType = false
  }  

  change(cellData: any): void 
  {
    this.title = 'Update User Type'
    this.buttonName = 'Update'
    // this.writeCategory.set(true)
    this.dataToUpdate.set(cellData)
    this.writeUserType = true
  } 
  
  remove(value: string): void 
  {
    this.removeData.set({ userType: value, currentPage: this.currentPage(), pagePage: this.perPage() })
    this.isModalOpen = true
  }   
  
  getData = async (event: any) => 
  {
    // this.currentPage.set(Number(event.page))
    // this.isLoading.set(true)  
    // await sleepWait(500)
    // this.store.dispatch(START_DEPARTMENT({ page: Number(this.currentPage()), limit: Number(this.perPage()) }))
  }  


}
