import { inject, Injectable } from "@angular/core";
import { Actions, createEffect, ofType } from "@ngrx/effects";
import { catchError, exhaustMap, map, switchMap, tap } from "rxjs/operators";
import { of } from "rxjs";
import { Router } from "@angular/router";
import { Store } from "@ngrx/store";
import AppState from "../../app.state";
import { ArtisanService } from "../../../service/management/artisan.service";
import { SetErrorMessage, SetLoadingStatus } from "../../actions/spinner.action";
import { ARTISAN_SUCCESS, CREATE_ARTISAN, UPDATE_ARTISAN, REMOVE_ARTISAN, START_ARTISAN } from "../../actions/management/artisan.actions";
import { ToastrService } from "ngx-toastr";


@Injectable({
    providedIn: 'root'
})

export class ArtisanEffect {

    private actions$ = inject(Actions);
    private artisanService = inject(ArtisanService);
    private store = inject(Store<AppState>);
    private router = inject(Router)

    constructor(private toastr: ToastrService){} 

    currentUrl!: string;
  
    artisan$ = createEffect(() => {
      return this.actions$.pipe(
        ofType(START_ARTISAN),
          switchMap((action) => 
           {
            return this.artisanService.artisans(action?.page, action?.limit)
             .pipe(
                map((data) => 
                {                          
                  const list = (data?.data?.data ?? []).map((item: any) => (
                    {
                      ...item,
                      divisions: { count: item?.divisions?.length, data: item?.divisions },
                      change: item?._id,
                      remove: item?._id,
                    }
                  ));

                  const transformed = Object.assign(list, {
                    pagination: {
                      currentPage: data?.data?.currentPage,
                      totalPages: data?.data?.totalPages,
                      totalDocs: data?.data?.totalDocs,
                      hasNextPage: data?.data?.hasNextPage,
                      hasPrevPage: data?.data?.hasPrevPage,
                    },
                  });

                  // const transformed = data?.data?.data?.map((item: any) => ({
                  //   ...item,
                  //   divisions: { count: item?.divisions?.length, data: item?.divisions },
                  //   change: item?._id,
                  //   remove: item?._id
                  // }))
                  // let pagination = 
                  // {
                  //   currentPage: data?.data?.currentPage,
                  //   totalPages: data?.data?.totalPages,
                  //   totalDocs: data?.data?.totalDocs,
                  //   hasNextPage: data?.data?.hasNextPage,
                  //   hasPrevPage: data?.data?.hasPrevPage
                  // }
                  this.store.dispatch(SetErrorMessage({ msg: "successful", statusCode: 200, operation: "all-category"  }))
                  this.store.dispatch(SetLoadingStatus({ loader: { loading: false, statusCode: 200 }}))
                  return ARTISAN_SUCCESS({ artisan: transformed });
                }
              ),
              catchError((errMsg: any) => 
                {
                  this.store.dispatch(SetErrorMessage({ msg: errMsg?.error?.message?.message, statusCode: errMsg?.error?.message?.statusCode, operation: "user-profile"  }))
                  this.store.dispatch(SetLoadingStatus({ loader: { loading: false, statusCode: 400 }}))
                  return of();
                }
              )
            )
          })
      )
    })

    artisanRedirect$ = createEffect(() => {
      return this.actions$.pipe(
        ofType(ARTISAN_SUCCESS),
          tap((action) => {
            // this.router.navigate([window.location.pathname])
          })
        )
    }, { dispatch: false }) 
  

    newArtisan$ = createEffect(() => {
      return this.actions$.pipe(
        ofType(CREATE_ARTISAN),
          switchMap((action) => 
           {
            return this.artisanService.create(action.name, action.description)
             .pipe(
                tap(
                  {
                    next: (data) => 
                    { 
                      this.toastr.success(data?.message),                      
                      this.store.dispatch(SetLoadingStatus({ loader: { loading: false, statusCode: 200 } })) 
                      this.store.dispatch(START_ARTISAN({ page: action.page, limit: action.perPage }))
                    },
                    error: (err) => { 
                      this.toastr.error( err?.error?.message, 'Error create new category'),
                      this.store.dispatch(SetLoadingStatus({ loader: { loading: false, statusCode: 400  } }))
                    },
                    complete: () => { 
                    }
                  }
                )
              )
          })
      )
    }, { dispatch: false, functional: true })
  

    upateArtisan$ = createEffect(() => {
      return this.actions$.pipe(
        ofType(UPDATE_ARTISAN),
          switchMap((action) => 
           {
            return this.artisanService.update(action.artisan, action.name, action.description)
             .pipe(
                tap(
                  {
                    next: (data) => 
                    { 
                      this.toastr.success(data?.message),                      
                      this.store.dispatch(SetLoadingStatus({ loader: { loading: false, statusCode: 200 } })) 
                      // this.store.dispatch(START_ARTISAN({ page: action.page, limit: action.perPage }))
                      // this.store.dispatch({ type: '[retrieve categories] category posting' })
                    },
                    error: (err) => { 
                      this.toastr.error( err?.error?.message, 'Error updating artisan'),
                      this.store.dispatch(SetLoadingStatus({ loader: { loading: false, statusCode: 400  } }))
                    },
                    complete: () => { 
                    }
                  }
                )
              )
          })
      )
    }, { dispatch: false, functional: true })


    removeArtisan$ = createEffect(() => {
      return this.actions$.pipe(
        ofType(REMOVE_ARTISAN),
          switchMap((action) => 
           {
            return this.artisanService.remove(action.artisan)
             .pipe(
                tap(
                  {
                    next: (data) => { 
                      this.toastr.success(data?.message)
                      this.store.dispatch(SetLoadingStatus({ loader: { loading: false, statusCode: 200  } }))
                      this.store.dispatch(START_ARTISAN({ page: action.page, limit: action.limit }))
                      },
                    error: (err) => { 
                      this.toastr.error( err?.error?.message, 'Error deleting')
                      // this.store.dispatch(SetLoadingStatus({ loader: { loading: false, statusCode: 400  } }))
                    },
                    complete: () => {
                      // this.store.dispatch(SetLoadingStatus({ loader: { loading: false, statusCode: 200 } })) 
                      // this.store.dispatch(LOAD_DIVISIONS({ category: this.divisions(), page: Number(this.currentPage()), limit: Number(this.perPage()) }))
                    },
                  }
                )
              )
           }
        )
      )
    }, { dispatch: false, functional: true })     

}