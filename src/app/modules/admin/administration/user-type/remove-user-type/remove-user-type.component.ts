import { Component, EventEmitter, input, Output, signal } from '@angular/core';
import { sleepWait } from '../../../../../util/sleep';
import AppState from '../../../../../state/app.state';
import { Store } from '@ngrx/store';
import { getSpinnerStatus } from '../../../../../state/selectors/spinner.selector';
import { BotinComponent } from '../../../../../components/controls/botin/botin.component';
import { REMOVE_USER_TYPE } from '../../../../../state/actions/administration/user-type.actions';


@Component({
  selector: 'app-remove-user-type',
  standalone: true,
  imports: [BotinComponent],
  templateUrl: './remove-user-type.component.html',
  styleUrl: './remove-user-type.component.scss'
})
export class RemoveUserTypeComponent {

  @Output() close: EventEmitter<void> = new EventEmitter()
  isLoading = signal<boolean>(false)
  removeData = input<any>()


  constructor(private store: Store<AppState>)
  {
    this.store.select(getSpinnerStatus).subscribe((data: any) => 
    {
       this.isLoading.set(data?.loader?.loading)
       if(!data?.loader?.loading)
       {
         this.isLoading.set(data?.loader?.loading)
       }
    })
  }   
  
  style: any = {
    'background-color' : '#be9d18',
    'color': 'black',
    'padding': '10px 20px 10px 20px' 
  }

  ChangeOnButtonHoverIn()
  {
    this.style = {
      'background-color' : '#776005',
      'color': 'white',
      'padding': '10px 20px 10px 20px'         
    }
  }

  ChangeOnButtonHoverOut()
  {
    this.style = {
      'background-color' : '#be9d18',
      'color': 'black',
      'padding': '10px 20px 10px 20px'        
    } 
  }

  closeModal()
  {
     this.close.emit()     
  }

  remove = async () =>
  {
    this.isLoading.set(true)
    await sleepWait(1000)
    this.store.dispatch(REMOVE_USER_TYPE({ userType: this.removeData().userType, page: this.removeData().currentPage, limit: this.removeData().perPage }))
  }

}
