import { Component, computed, DestroyRef, EventEmitter, inject, Input, OnInit, Output, signal, TemplateRef } from '@angular/core';
import {
  createAngularTable,
  getCoreRowModel,
  ColumnDef,
  FlexRenderDirective,
  createColumnHelper,
  flexRenderComponent
} from '@tanstack/angular-table';
import { bootstrapPlusCircleFill } from '@ng-icons/bootstrap-icons';
import { NgIcon } from '@ng-icons/core';
import { ReactiveFormsModule } from '@angular/forms';
import { Store } from '@ngrx/store';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { BotinComponent } from '../../../components/controls/botin/botin.component';
import { InputFieldComponent } from '../../../components/controls/input-field/input-field.component';
import { LoaderComponent } from '../../../components/loader/loader.component';
import { ModalComponent } from '../../../components/modal/modal.component';
import { DataLoaderComponent } from '../../../shared/data-loader/data-loader.component';
import AppState from '../../../state/app.state';
import { GET_OFFERS } from '../../../state/actions/offer.actions';
import { getAllOffer } from '../../../state/selectors/offer.selector';
import { toSentenceCase } from '../../../util/text';
import currencyFormatter from '../../../util/currency-formatter';
import { TextListingComponent } from '../../../util/icons/text-listing/text-listing.component'
import { Router } from '@angular/router';
import { HyperlinkNavigateToComponent } from '../../../util/icons/hyperlink-navigate-to/hyperlink-navigate-to.component';


@Component({
  selector: 'app-offers',
  standalone: true,
  imports: [
              FlexRenderDirective, ModalComponent, NgIcon, ReactiveFormsModule, LoaderComponent, DataLoaderComponent, InputFieldComponent, BotinComponent 
           ],
  templateUrl: './offers.component.html',
  styleUrl: './offers.component.scss'
})
export class OffersComponent implements OnInit {

  private store = inject(Store<AppState>)
  private destroyRef = inject(DestroyRef)
  private router = inject(Router)

  @Input() title: string = ''
  @Input() buttonName: string = ''
  @Output() close: EventEmitter<void> = new EventEmitter()

  PageTitle: string = 'Offers'

  isModalOpen: boolean = false
  isLoading: boolean = false
  message: string = ''
  statusCode!: number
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
  fetchingData = signal<boolean>(false)

  
  async ngOnInit()
  {
    this.fetchingData.set(true)

    this.store.select(getAllOffer)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((data: any) => 
      {
        if(data) 
        {
          this.data.set(data);
          this.fetchingData.set(false);
        }
      }); 

      this.store.dispatch(GET_OFFERS({ page: 1, limit: 20 })) 
  }

  columns: ColumnDef<any>[] = [
    {
      accessorKey: 'title',
      header: 'Title',
      cell: (info) => toSentenceCase(info.renderValue() as string),
    },
    {
       accessorKey: 'divisions',
       header: 'Divisions',
       cell: (context) => 
       {
          return flexRenderComponent(
            TextListingComponent, {
              inputs: {
                value: context.cell.getValue<any>(),
              }
            }
          )
       }
    },
    {
      accessorKey: 'amount',
      header: 'Amount',
      cell: (info) => currencyFormatter(info.renderValue() as string),
    },
    {
      accessorKey: 'percentage',
      header: 'Commission',
      cell: (info) =>  {
         const commission: any = info.renderValue()
         return currencyFormatter(commission?.amount)
      }
      // currencyFormatter(info.renderValue() as string)
      // cell: (info) => {
      //   const tenPercent: any = (info.renderValue() as number) * 0.1
      //   const currency = currencyFormatter(tenPercent)
      //   return currency
      // }
    },
    {
      accessorKey: 'tag',
      header: 'Tag',
      cell: (info) => toSentenceCase(info.renderValue() as string),
    },
    {
      accessorKey: 'state',
      header: 'State',
      cell: (info) => toSentenceCase(info.renderValue() as string),
    },
    // {
    //   accessorKey: 'address',
    //   header: 'Address',
    //   cell: (info) => toSentenceCase(info.renderValue() as string),
    // },
    {
      accessorKey: 'requiredWorker',
      header: 'Workers',
      cell: (info) => {
        const request = info.renderValue()
        return `<div class="flex justify-center items-center">`+request+`</div>`
      }
    },
    {
      accessorKey: 'technicianRequest',
      header: 'Request',
      cell: (info) => {
        const request = info.renderValue()
        return `<div class="flex justify-center items-center">`+request+`</div>`
      }
    },
    {
      accessorKey: 'comments',
      header: 'Comments',
      cell: (info) => {
        const comment = info.renderValue()
        return `<div class="flex justify-center items-center">`+comment+`</div>`
      }
    },
    {
      accessorKey: 'status',
      header: 'Verification',
      // cell: (info) => toSentenceCase(info.renderValue() as string),
      cell: (info) => 
      {
        const status = info.renderValue()
        let match: string = ''

        if(status === 'pending')
        {
          // match = `<span class="px-2 py-1 rounded-lg text-[11px] bg-black text-white">`+status+`</span>`
          match = `<span class="px-2 py-1 rounded-lg text-[12px] text-black font-bold">`+status?.charAt(0).toUpperCase() + status?.slice(1).toLowerCase()+`</span>`
        }
        if(status === 'approved')
        {
          match = `<span class="px-2 py-1 rounded-lg text-[12px] text-green-700 font-bold">`+status?.charAt(0).toUpperCase() + status?.slice(1).toLowerCase()+`</span>`
          // match = `<span class="px-2 py-1 rounded-lg text-[12px] bg-green-500 text-white">`+status+`</span>`
        }  
        if(status === 'cancelled')
        {
          // match = `<span class="px-2 py-1 rounded-lg text-[12px] bg-red-500 text-white">`+status+`</span>`
          match = `<span class="px-2 py-1 rounded-lg text-[12px] text-red-700 font-bold">`+status?.charAt(0).toUpperCase() + status?.slice(1).toLowerCase()+`</span>`
        } 
        return match
      }
    },
    {
      accessorKey: 'paymentStatus',
      header: 'Payment',
      cell: (info) => 
      {
        const paymentStatus = info.renderValue() === false ? 'Not Paid' : 'Paid'
        let match: string = ''

        if(paymentStatus === 'Not Paid')
        {
          match = `<span class="px-2 py-1 rounded-lg text-[10px] bg-red-500 text-white">`+paymentStatus+`</span>`
        }
        if(paymentStatus === 'Paid')
        {
          match = `<span class="px-2 py-1 rounded-lg text-[10px] bg-green-500 text-white">`+paymentStatus+`</span>`
        } 
        return match

      },
    },
    {
      accessorKey: '...',
      header: 'Review Offer',
      cell: (info) => {
        const rowId: any = info.row.original._id
        const path: string = `/admin/offer/${rowId}`
        const text: string = 'review offer'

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
      },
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

  goTo(path: string)
  {
    this.router.navigate([path])
  }


}




