import { inject, Injectable } from "@angular/core";
import { Actions, createEffect, ofType } from "@ngrx/effects";
import { catchError, exhaustMap, map, switchMap, tap } from "rxjs/operators";
import { of } from "rxjs";
import { Router } from "@angular/router";
import { Store } from "@ngrx/store";
import AppState from "../../app.state";
import { UserTypeService } from "../../../service/administration/user-type.service";
import { SetErrorMessage, SetLoadingStatus } from "../../actions/spinner.action";
import { ToastrService } from "ngx-toastr";
import { CREATE_USER_TYPE, REMOVE_USER_TYPE, START_USER_TYPE, UPDATE_USER_TYPE, USER_TYPE_SUCCESS } from "../../actions/administration/user-type.actions";


@Injectable({
    providedIn: 'root'
})

export class UserTypeEffect {

    private actions$ = inject(Actions);
    private userTypeService = inject(UserTypeService);
    private store = inject(Store<AppState>);
    private router = inject(Router)

    constructor(private toastr: ToastrService){} 

    currentUrl!: string;
  
    userType$ = createEffect(() => {
      return this.actions$.pipe(
        ofType(START_USER_TYPE),
          switchMap((action) => 
           {
            return this.userTypeService.userTypes(action?.page, action?.limit)
             .pipe(
                map((data) => 
                {                     console.log("Inside Artisan Effect")     
                  const list = (data?.data?.data ?? []).map((item: any) => (
                  {
                    ...item,
                    change: item?._id,
                    remove: item?._id,
                  }
                ));
                
                const transformed = Object.assign(list, {
                  pagination: 
                  {
                    currentPage: data?.data?.currentPage,
                    totalPages: data?.data?.totalPages,
                    totalDocs: data?.data?.totalDocs,
                    hasNextPage: data?.data?.hasNextPage,
                    hasPrevPage: data?.data?.hasPrevPage,
                  }
                });
              
                // const transformed = data?.data?.data?.map((item: any) => ({
                  //   ...item,
                  //   divisions: { count: item?.divisions?.length, data: item?.divisions },
                  //   change: item?._id,
                  //   remove: item?._id
                  // }))
                  // transformed.pagination = 
                  // {
                  //   currentPage: data?.data?.currentPage,
                  //   totalPages: data?.data?.totalPages,
                  //   totalDocs: data?.data?.totalDocs,
                  //   hasNextPage: data?.data?.hasNextPage,
                  //   hasPrevPage: data?.data?.hasPrevPage
                  // }
                  // console.log(transformed)

                  this.store.dispatch(SetErrorMessage({ msg: "successful", statusCode: 200, operation: "all-category"  }))
                  this.store.dispatch(SetLoadingStatus({ loader: { loading: false, statusCode: 200 }}))
                  return USER_TYPE_SUCCESS({ user_type : transformed });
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

    userTypeRedirect$ = createEffect(() => {
      return this.actions$.pipe(
        ofType(USER_TYPE_SUCCESS),
          tap((action) => {
            // this.router.navigate([window.location.pathname])
          })
        )
    }, { dispatch: false }) 
  

    newUserType$ = createEffect(() => {
      return this.actions$.pipe(
        ofType(CREATE_USER_TYPE),
          switchMap((action) => 
           {
            return this.userTypeService.create(action.name, action.description)
             .pipe(
                tap(
                  {
                    next: (data) => 
                    { 
                      this.toastr.success(data?.message),                      
                      this.store.dispatch(SetLoadingStatus({ loader: { loading: false, statusCode: 200 } })) 
                      this.store.dispatch(START_USER_TYPE({ page: action.page, limit: action.perPage }))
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
  

    upateUserType$ = createEffect(() => {
      return this.actions$.pipe(
        ofType(UPDATE_USER_TYPE),
          switchMap((action) => 
           {
            return this.userTypeService.update(action.userType, action.name, action.description)
             .pipe(
                tap(
                  {
                    next: (data) => 
                    { 
                      this.toastr.success(data?.message),                      
                      this.store.dispatch(SetLoadingStatus({ loader: { loading: false, statusCode: 200 } })) 
                      this.store.dispatch(START_USER_TYPE({ page: action.page, limit: action.perPage }))
                      // this.store.dispatch({ type: '[retrieve categories] category posting' })
                    },
                    error: (err) => { 
                      this.toastr.error( err?.error?.message, 'Error updating user type'),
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


    removeUserType$ = createEffect(() => {
      return this.actions$.pipe(
        ofType(REMOVE_USER_TYPE),
          switchMap((action) => 
           {
            return this.userTypeService.remove(action.userType)
             .pipe(
                tap(
                  {
                    next: (data) => { 
                      this.toastr.success(data?.message)
                      this.store.dispatch(SetLoadingStatus({ loader: { loading: false, statusCode: 200  } }))
                      this.store.dispatch(START_USER_TYPE({ page: action.page, limit: action.limit }))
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