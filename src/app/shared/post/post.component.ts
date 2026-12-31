import { Component, ElementRef, EventEmitter, inject, input, Input, model, OnChanges, OnInit, output, Output, signal, SimpleChanges, ViewChild, viewChild } from '@angular/core';
import { Store } from '@ngrx/store';
import AppState from '../../state/app.state';
import { getResponseMessage, getSpinnerStatus } from '../../state/selectors/spinner.selector';
import { AbstractControl, FormArray, FormBuilder, FormControl, FormGroup, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { BotinComponent } from '../../components/controls/botin/botin.component';
import { InputFieldComponent } from '../../components/controls/input-field/input-field.component';
import { ModalComponent } from '../../components/modal/modal.component';
import { SetErrorMessage, SetLoadingStatus } from '../../state/actions/spinner.action';
import { delay, of } from 'rxjs';
import { TextAreaComponent } from '../../components/controls/text-area/text-area.component';
import { LoaderComponent } from '../../components/loader/loader.component';
import { SearchComponent } from '../../components/search/search.component';
import { SuggestionComponent } from '../../components/suggestion/suggestion.component';
import { CheckComponent } from '../../components/controls/check/check.component';
import { CommonModule, NgFor, NgIf } from '@angular/common';
import { DatabaseService } from '../../service/db/database.service';
import { DataLoaderComponent } from '../data-loader/data-loader.component';
import { GET_OFFERS, POST_OFFER } from '../../state/actions/offer.actions';
import { SelectComponent } from '../../components/controls/select/select.component';



export const jobAmountRequired = (control: AbstractControl): ValidationErrors | null => 
{
   return control.value?.length === 0 || control.value === null ? { jobAmountRequired : 'jobAmountRequired' } :  null
}

export const  jobTitleRequired = (control: AbstractControl): ValidationErrors | null => 
{
   return control.value?.length === 0 || control.value === null ? { jobTitleRequired : 'jobTitleRequired' } :  null
}

export const floorLevelRequired = (control: AbstractControl): ValidationErrors | null => 
{
   return control.value?.length === 0 || control.value === '-1' ? { floorLevelRequired : 'floorLevelRequired' } :  null
}

export const jobDescriptionRequired = (control: AbstractControl): ValidationErrors | null => 
{
   return control.value?.length === 0 || control.value === null ? { jobDescriptionRequired : 'jobDescriptionRequired' } :  null
}

export const noOfWorkersRequired = (control: AbstractControl): ValidationErrors | null => 
{
   return control.value?.length === 0 || control.value === null ? { noOfWorkersRequired : 'noOfWorkersRequired' } :  null
}



@Component({
  selector: 'app-post',
  standalone: true,
  imports: [
              RouterModule, ReactiveFormsModule, CommonModule, NgIf, NgFor, DataLoaderComponent, SelectComponent, DataLoaderComponent,
              BotinComponent, InputFieldComponent, CheckComponent, ModalComponent, TextAreaComponent, LoaderComponent, SearchComponent, SuggestionComponent
           ],
  templateUrl: './post.component.html',
  styleUrl: './post.component.scss'
})
export class PostComponent implements OnInit, OnChanges {

   private store = inject(Store<AppState>)
   dbService = inject(DatabaseService)

   @Input() title: string = ''
   @Input() buttonName: string = ''
   close = output()
   option: string = '-1'
   @ViewChild('location') location: ElementRef | undefined
   @ViewChild('workers') wk!: InputFieldComponent<number>
   posting = input<boolean>(false)
   loadingCategories = signal<boolean>(false)
   enable = signal<boolean>(true)
   result = signal<any>([])
   value: string = ''
   
   division = signal<any>([])
   job = signal<string>("")
   longitude = signal<string>("192.168.3.14")
   latitude = signal<string>("192.168.1.1")
   country = signal<string>("nigeria")
   state = signal<string>("lagos")
   address = signal<string>("bode thomas")

   locationError = signal<string>('')
   postingJobError = signal<string>('')
   selectDivisionError = signal<string>('')
   noOfWorkersError = signal<string>('')
   error = signal<string>('')
       
   pageTitle: string = 'Post Job'
   isLoading: boolean = false
   message: string = ''
   statusCode!: number
   style: any = {
     'background-color' : '#be9d18',
     'color': 'black',
     'padding': '20px'
   }

   rows: number = 5
   cols: number = 20

   data: [] = []
   showList = signal<boolean>(false)

   selectedOption = signal<string[]>([])
   selectedCategory = signal<string>('')
  
   errorMessages = 
   { 
     jobTitleRequired: 'Enter job title',
     jobAmountRequired: 'Enter job amount',
     floorLevelRequired: 'Select floor level',
     jobDescriptionRequired: 'Give necessary info about the job',
     noOfWorkersRequired: 'Give the number of worker you need on site'
   } 

   floors: { _id: string, name: string }[] = 
   [
      { _id: 'bungalow', name:'Bungalow' },
      { _id: '1', name:'Floor One' },
      { _id: '2', name:'Floor Two' },
      { _id: '3', name:'Floor Three' },
      { _id: '4', name:'Floor Four' }
   ]

   postJob!: FormGroup;

   constructor(private fb: FormBuilder) {}

   ngOnInit(): void 
   {
      this.postJob = this.fb.group(
        {
          options: this.fb.array([]), // Initialize empty array
          amount: new FormControl('', [jobAmountRequired]),
          jobTitle: new FormControl('', [jobTitleRequired]),
          floor: new FormControl('-1', [floorLevelRequired]),
          jobInformation: new FormControl('', [jobDescriptionRequired]),
          location: new FormControl(''),
          noOfWorkers: new FormControl('', [noOfWorkersRequired])
        }
      );

      this.store.select(getSpinnerStatus).subscribe((data: any) => 
      {
        if(data?.loader?.page === 'post-offer' && data?.loader?.statusCode === 200)
        {
          this.isLoading = data?.loader?.loading
          this.store.dispatch(GET_OFFERS({ page: 1, limit: 20 }))
          this.closeModal()
        }
        if(data?.loader?.page === 'post-offer' && data?.loader?.statusCode === 400)
        {
          this.error.set('Unable to post an offer')
          this.isLoading = data?.loader?.loading
        }
      })       

      this.store.select(getResponseMessage).subscribe((data: any) => 
        {
          if(data?.response?.operation === 'post-offer')
          {
            this.error.set(data?.response?.msg)
          }
        }
      )
   }

   get options(): FormArray 
   {
     return this.postJob.get('options') as FormArray;
   }

   // Add/Remove methods
  addSkill() 
  { 
    // for (let index = 0; index < array.length; index++) 
    // {
    //   const element = array[index];
      
    // }
  }
  //  addSkill() { this.options.push(this.fb.control('')); }

  // addSkill() { this.options.push() }

  divisions = (data: any) => 
  {
    this.job.set(data?.id)
    this.options.clear()
    this.postingJobError.set("")
    this.selectedOption.set([])
    this.selectedCategory = data?.id
    if(data.divisions.length > 0)
    {
      for (let index = 0; index < data.divisions.length; index++) 
      {
        let content = data?.divisions[index]
        this.options.push(this.fb.control(content))      
      }
    }
  }

  closeModal()
  {
     this.close.emit()
  }
   
  removeSkill(i: number) { this.options.removeAt(i); }

  ngOnChanges(changes: SimpleChanges)
  {
    if(changes['posting'])
    {
      const url: string = 'artisan'
      // this.store.dispatch(START_SUGGESTION({ url }))
      this.artisans()
    }
  }

  artisans = async () => 
  {
    const workers = await this.dbService.getStoredArtisan()
    this.result.set(workers[0])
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
    this.style = 
    {
      'background-color' : '#be9d18',
      'color': 'black',
      'padding': '20px'        
    } 
  }
       
  write = async () => 
  {    
    this.error.set("")
    this.isLoading = true
    if(this.job() === "" || this.job() === null)
    {
      this.postingJobError.set("Select a job to post")   
      this.isLoading = false   
    } else {
      if(this.selectedOption()?.length === 0 && this.job() !== "")
      {
        this.selectDivisionError.set("Select at least a division")
        this.isLoading = false
      }
    }
    if(this.location?.nativeElement?.value === "" || this.location?.nativeElement?.value === null)
    {
      this.locationError.set("Give location where work will be done")
      this.isLoading = false
    }

    // this.store.dispatch(SetLoadingStatus({ loader: { loading: true, statusCode: 0 }}))
    if(this.postJob.valid)
    {
      of(this.postJob.value)
      .pipe(delay(1000))
      .subscribe(jobPosting => 
       {
          const workerValue = this.wk?.value
          if(workerValue === "" || Number(workerValue) < 0 || Number(workerValue) === 0 || workerValue === null)
          {
            this.noOfWorkersError.set("How many artisan do you need")
            this.isLoading = false
          } else {

            const jobTitle = jobPosting['jobTitle']!
            const jobOptions = jobPosting['options']!
            const jobAmount = jobPosting['amount']!
            const jobFloor = jobPosting['floor']!
            const jobInfo = jobPosting['jobInformation']!  
            const jobLocation = jobPosting['location']
            const noOfWorkers = jobPosting['noOfWorkers']!  

            const workOffer = 
            {
                work: this.job(),
                divisions: this.selectedOption(),
                title: jobTitle,
                amount: jobAmount,
                floor: jobFloor,
                information: jobInfo,
                longitude: this.longitude(),
                latitude: this.latitude(),
                country: this.country(),
                state: this.state(),
                location: jobLocation,
                noOfWorkers: noOfWorkers,
                address: this.address()
            }
            this.store.dispatch(POST_OFFER({ offer: workOffer }))
          }
       }
      )
    } else {
       this.postJob.markAllAsTouched()
       this.isLoading = false
       this.store.dispatch(SetLoadingStatus({ loader: { loading: false, statusCode: 0 }}))
       this.message = "Attend to all fields"
       this.store.dispatch(SetErrorMessage({ msg: this.message, statusCode: 400, operation: "authenticate-user"  }))
    }     
  }

  sendIt()
  {
    console.log(this.selectedOption(), this.selectedCategory)
  }

  selectDivision(option: any)
  {
    
    if(this.selectedOption().includes(option))
    {
      this.selectedOption.update(current => current.filter(str => str !== option))
    } else {
      this.selectedOption().push(option)
    }
    if(this.selectedOption()?.length === 0 && this.job() !== "")
    {
      this.postingJobError.set("")
      this.selectDivisionError.set("Select at least a division")
    } else {
      this.postingJobError.set("")
      this.selectDivisionError.set("")      
    }
  }

  hello(data: any)
  {
    
  }

  ngDoCheck()
  {
    //  console.log(this.location?.nativeElement.value)
  }

}
