import { Component, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { PageTittleComponent } from '../section/page-tittle/page-tittle.component';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Store } from '@ngrx/store';
import { DASH_BOARD } from '../../../state/actions/user.actions';
import AppState from '../../../state/app.state';
import { getOverview } from '../../../state/selectors/admin/user.selector';
import { getSpinnerStatus } from '../../../state/selectors/spinner.selector';
import { PulsateComponent } from '../../../components/pulsate/pulsate.component';
import { DataLoaderComponent } from '../../../shared/data-loader/data-loader.component';

@Component({
  selector: 'app-overview',
  standalone: true,
  imports: [PulsateComponent, PageTittleComponent, DataLoaderComponent],
  templateUrl: './overview.component.html',
  styleUrl: './overview.component.scss'
})
export class OverviewComponent implements OnInit {

   private store = inject(Store<AppState>)
   private destroyRef = inject(DestroyRef);   

   title = signal<string>('Overview')
   summaries = signal<any>([])
   fetchingData = signal<boolean>(false)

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
