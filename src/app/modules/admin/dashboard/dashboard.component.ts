import { Component, DestroyRef, inject, Input, OnInit, signal } from '@angular/core';
import { PulsateComponent } from '../../../components/pulsate/pulsate.component';
import { LoaderComponent } from '../../../components/loader/loader.component';
import { Store } from '@ngrx/store';
import AppState from '../../../state/app.state';
import { getSpinnerStatus } from '../../../state/selectors/spinner.selector';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { delay } from 'rxjs';
import { getOverview } from '../../../state/selectors/admin/user.selector';
import { DASH_BOARD } from '../../../state/actions/user.actions';
import { DataLoaderComponent } from '../../../shared/data-loader/data-loader.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [PulsateComponent, LoaderComponent, DataLoaderComponent],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent implements OnInit {

   private store = inject(Store<AppState>)
   private destroyRef = inject(DestroyRef);   

   title: string = "Overview"
   users = ["first", "second", "third", "fourth", "fifth", "six", "seven", "eight"]

   summaries = signal<any>([])
   fetchingData = signal<boolean>(false)

   @Input() Action: boolean = false
   @Input() ViewAction: boolean = false
   @Input() TableType: string = ''
   
   constructor(){}

   ngOnInit(): void 
   {
      this.fetchingData.set(true)

      this.store.select(getSpinnerStatus)
         .pipe(takeUntilDestroyed(this.destroyRef))
         .subscribe((data: any) => 
         {
            if(data?.loader?.page === 'dashboard')
            {
              this.fetchingData.set(data?.loader?.loading);
            }
         });

      this.store.select(getOverview)
         .pipe(takeUntilDestroyed(this.destroyRef))
         .subscribe((data: any) => 
         {
            this.summaries.set(data?.data)
            this.fetchingData.set(false);
         }); 
      
      this.store.dispatch(DASH_BOARD())
   }

}
