import { Component, EventEmitter, inject, input, Input, OnChanges, OnInit, output, Output, signal, SimpleChanges } from '@angular/core';
import { Store } from '@ngrx/store';
import AppState from '../../../state/app.state';
import { getResponseMessage, getSpinnerStatus } from '../../../state/selectors/spinner.selector';
import { AbstractControl, FormArray, FormBuilder, FormControl, FormGroup, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { BotinComponent } from '../../../components/controls/botin/botin.component';
import { InputFieldComponent } from '../../../components/controls/input-field/input-field.component';
import { ModalComponent } from '../../../components/modal/modal.component';
import { SetErrorMessage, SetLoadingStatus } from '../../../state/actions/spinner.action';
import { delay, of } from 'rxjs';
import { TextAreaComponent } from '../../../components/controls/text-area/text-area.component';
import { LoaderComponent } from '../../../components/loader/loader.component';
import { RETRIEVE_CATEGORY } from '../../../state/actions/job.actions';
import { SearchComponent } from '../../../components/search/search.component';
import { SuggestionComponent } from '../../../components/suggestion/suggestion.component';
import { START_SUGGESTION } from '../../../state/actions/suggestion.actions';
import { getSearchSugesstions } from '../../../state/selectors/suggestion.selector';
import { CheckComponent } from '../../../components/controls/check/check.component';
import { CommonModule, NgFor, NgIf } from '@angular/common';
import { DatabaseService } from '../../../service/db/database.service';



export const jobCategoryRequired = (control: AbstractControl): ValidationErrors | null => 
{
   return control.value?.length === 0 || control.value === null ? { jobCategoryRequired : 'jobCategoryRequired' } :  null
}

export const jobNameRequired = (control: AbstractControl): ValidationErrors | null => 
{
   return control.value?.length === 0 || control.value === null ? { jobNameRequired : 'jobNameRequired' } :  null
}

export const jobAmountRequired = (control: AbstractControl): ValidationErrors | null => 
{
   return control.value?.length === 0 || control.value === null ? { jobAmountRequired : 'jobAmountRequired' } :  null
}

export const jobDescriptionRequired = (control: AbstractControl): ValidationErrors | null => 
{
   return control.value?.length === 0 || control.value === null ? { jobDescriptionRequired : 'jobDescriptionRequired' } :  null
}

@Component({
  selector: 'app-post',
  standalone: true,
  imports: [
              RouterModule, ReactiveFormsModule, CommonModule, NgIf, NgFor,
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
   posting = input<boolean>(false)
   loadingCategories = signal<boolean>(false)
   enable = signal<boolean>(true)
   result = signal<any>([])
   division = signal<any>([])
   job = signal<string>("")
   location = signal<string>("")
   locationError = signal<string>('')
   postingJobError = signal<string>('')
   selectDivisionError = signal<string>('')
       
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

   data: [] = []
   showList = signal<boolean>(false)

   selectedOption = signal<string[]>([])
   selectedCategory = signal<string>('')
  
   errorMessages = 
   { 
      jobCategory: 'Select work', 
      jobAmountRequired: 'Enter job amount',
      jobDescriptionRequired: 'Give necessary info about the job'
   } 

   postJob!: FormGroup;

   constructor(private fb: FormBuilder) {}

   ngOnInit(): void 
   {
      this.postJob = this.fb.group(
        {
          // jobCategory: new FormControl('', [jobCategoryRequired]),
          options: this.fb.array([]), // Initialize empty array
          amount: new FormControl('', [jobAmountRequired]),          
          jobInformation: new FormControl('', [jobDescriptionRequired]),
        }
      );

      // this.store.select(getSearchSugesstions).subscribe((data: any) => 
      //   {
      //     this.result.set(data)
      //   }
      // )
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
    console.log(this.job())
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
    if(this.job() === "" || this.job() === null)
    {
      this.postingJobError.set("Select a job to post")      
    } else {
      if(this.selectedOption()?.length === 0 && this.job() !== "")
      {
        this.selectDivisionError.set("Select at least a division")
      }
    }
    if(this.location() === "" || this.location() === null)
    {
      this.locationError.set("Give location where work will be done")
    }
    this.store.dispatch(SetLoadingStatus({ loader: { loading: true, statusCode: 0 }}))
    if(this.postJob.valid)
    {
      of(this.postJob.value)
      .pipe(delay(1000))
      .subscribe(jobPosting => 
       {
         const jobOptions = jobPosting['options']!
         const jobAmount = jobPosting['amount']!
         const jobInfo = jobPosting['jobInformation']!  
         console.log(jobOptions, jobAmount, jobInfo)
         // this.store.dispatch(START_LOGIN({ categoryName, categoryDescription }))
       }
      )
    } else {
        this.postJob.markAllAsTouched()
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


}
