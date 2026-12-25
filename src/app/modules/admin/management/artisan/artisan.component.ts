import { Component, computed, DestroyRef, effect, inject, input, signal, SimpleChanges, TemplateRef } from '@angular/core';
import {
  createAngularTable,
  getCoreRowModel,
  ColumnDef,
  FlexRenderDirective,
  createColumnHelper,
  flexRenderComponent,
  getPaginationRowModel,
  PaginationState
} from '@tanstack/angular-table';
import { EditComponent } from '../../../../util/icons/edit/edit.component';
import { DeleteComponent } from '../../../../util/icons/delete/delete.component';
import { ModalComponent } from '../../../../components/modal/modal.component';
import { NgIcon } from '@ng-icons/core';
import { bootstrapPlusCircleFill } from '@ng-icons/bootstrap-icons';
import { Store } from '@ngrx/store';
import AppState from '../../../../state/app.state';
import { getSpinnerStatus } from '../../../../state/selectors/spinner.selector';
import { START_ARTISAN } from '../../../../state/actions/management/artisan.actions';
import { getAllArtisan } from '../../../../state/selectors/admin/management/artisan.selector';
import { toSentenceCase } from '../../../../util/text';
import { LoaderComponent } from '../../../../components/loader/loader.component';
import { sleepWait } from '../../../../util/sleep';
import { BoteenComponent } from '../../../../util/icons/boteen/boteen.component';
import { DivisionComponent } from '../artisan/divisions/division/division.component';
import { PaginationComponent } from '../../../../components/pagination/pagination.component';
import { WriteArtisanComponent } from './write-artisan/write-artisan.component';
import { RemoveArtisanComponent } from './remove-artisan/remove-artisan.component';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { DataLoaderComponent } from '../../../../shared/data-loader/data-loader.component';

// 1. Define your data structure
// type Person = { firstName: string; lastName: string; age: number, gender: string }

const columnHelper = createColumnHelper<any>();

@Component({
  selector: 'app-artisan',
  standalone: true,
  imports: [
              FlexRenderDirective, NgIcon, 
              PaginationComponent, DivisionComponent, WriteArtisanComponent, RemoveArtisanComponent, ModalComponent, ModalComponent, DataLoaderComponent, LoaderComponent,
           ],
  templateUrl: './artisan.component.html',
  styleUrl: './artisan.component.scss'
})
export class ArtisanComponent {

  
  private destroyRef = inject(DestroyRef)
  
  PageTitle: string = 'Artisans'
  buttonName: string = ''
  writeArtisan = signal<boolean>(false)
  addIcon: any = bootstrapPlusCircleFill
  isLoading = signal<boolean>(false)

  divisions = signal<any>([])
  action = signal<string>('[retrieve categories] category posting')

  category = signal<string>('')
  path = signal<string>('')
  removeData = signal<any>(null)

  // pagination
  currentPage = signal<number>(1)
  perPage  = signal<number>(10)
  totalPages = signal<number>(5)
  totalDocs =  signal<number>(10)
  hasNextPage =  signal<boolean>(true)
  hasPrevPage =  signal<boolean>(true)

  isModalOpen: boolean = false
  title: string = ''
  modalWidth: string = 'w-[700px]'
  actions: boolean = false
  dataToUpdate = signal<any>(null)
  id = signal<string>("")

  boteenStyle: any = {
    'color': 'black',
    'border': '2px solid #3e4095',
    'border-radius': '10px'
  }
  linkCss: string = "text-black border-2 bg-gray-200 hover:bg-[#3e4095] hover:text-white"
  unLinkCss: string = "text-black border-2 bg-yellow-200 hover:bg-gray-600 hover:text-white"
  boteeName: string = 'Link'  

  constructor(private store: Store<AppState>)
  {
    effect(() => 
    {
       this.dataToUpdate() 
    }) 
  }   

  // 2. Define data
  data = signal<any>([])

  async ngOnInit()
  {
    this.isLoading.set(true)    
    this.buttonName = 'Save'

    this.store.select(getSpinnerStatus)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((data: any) => 
      {
        this.isLoading.set(data?.loader?.loading)
        if(!data?.loader?.loading)
        {
          this.isModalOpen = false
          this.isLoading.set(data?.loader?.loading)
          // this.writeArtisan.set(false)   
        }
      }) 

    this.store.select(getAllArtisan)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((data: any) => 
      {
        this.isLoading.set(false)
        this.data.set(data?.artisan)
        this.currentPage.set(data?.artisan?.pagination?.currentPage)
        this.totalPages.set(data?.artisan?.pagination?.totalPages)
        this.hasPrevPage.set(data?.artisan?.pagination?.hasPrevPage)
        this.hasNextPage.set(data?.artisan?.pagination?.hasNextPage)
      })    

    this.store.dispatch(START_ARTISAN({ page: Number(this.currentPage()), limit: Number(this.perPage()) }))
  }

  isNeed = computed(() => this.writeArtisan())

  writeArtisann = () => 
  {
    this.dataToUpdate.set({ id: "", data: { name: '', description: '' } })
    this.writeArtisan.set(false)
  }

  create(value: string)
  {
    this.title = value
    this.writeArtisan.set(true)   
  }

  change(cellData: any): void 
  {
    this.title = 'Update Artisan'
    this.buttonName = 'Update'
    this.writeArtisan.set(true)
    this.dataToUpdate.set(cellData)
  } 

  remove(value: string): void 
  {
    // this.title = 'Delete Artisan'
    // this.buttonName = 'Remove'
    this.removeData.set({ artisan: value, currentPage: this.currentPage(), pagePage: this.perPage() })
    this.isModalOpen = true
  }  

  columns: ColumnDef<any>[] = [
    {
      accessorKey: 'name',
      header: 'Name',
      cell: (info) => toSentenceCase(info.renderValue() as string),
    },
    {
      accessorKey: 'description',
      header: 'Description',
      cell: (info) => toSentenceCase(info.renderValue() as string),
    },
    {
      accessorKey: 'divisions',
      header: 'Divisions',
      cell: (context) => 
      {
         const rowId: string = context.row.original?._id as string
         return flexRenderComponent(
            BoteenComponent, {
              inputs: {
                value: context.getValue<{ count: number, data: any }>(),
                boteenStyle: this.boteenStyle,
                boteenCssClass: this.unLinkCss,
              },
              outputs: {
                clickEvent: (division) => this.categoryDivisions(rowId)
              }
            }
          )
       }       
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

  pagination = signal<PaginationState>(
    {
      pageIndex: 0,
      pageSize: 20,
    }
  )  

  // 4. Create the table instance
  table = createAngularTable(() => (
    {
      data: this.data(),
      columns: this.columns,
      // state: {
      //   pagination: this.pagination(),
      // },
      // state: {
      //    pagination: this.pagination()
      // },
      manualPagination: true,
      getCoreRowModel: getCoreRowModel(),
      rowCount: 12,
    }
  ));

  // table = createAngularTable(() => ({
  //   data: this.data(),
  //   columns: this.columns,
  //   getCoreRowModel: getCoreRowModel(),
  // })) 

  categoryDivisions(rowId: string): void
  {
    this.title = 'All division under category'
    this.buttonName = 'Save'
    this.actions = true        
    this.dataToUpdate.set({ id: "", data: { name: "", description: "" } })
    this.divisions.set(rowId) 
  }

  onConfirm = () => 
  {
  }

  closeModal = () => 
  {
    this.store.dispatch(START_ARTISAN({ page: Number(this.currentPage()), limit: Number(this.perPage()) }))
    this.actions = false
  }

  getData = async (event: any) => 
  {
    this.currentPage.set(Number(event.page))
    this.isLoading.set(true)  
    await sleepWait(500)
    // this.store.dispatch(START_ARTISAN({ page: Number(this.currentPage()), limit: Number(this.perPage()) }))
  }
  

}


