import { inject, Injectable } from "@angular/core";
import { Actions, createEffect, ofType } from "@ngrx/effects";
import { catchError, exhaustMap, finalize, map, switchMap, tap } from "rxjs/operators";
import { of } from "rxjs";
import { Router } from "@angular/router";
import { Store } from "@ngrx/store";
import { SetErrorMessage, SetLoadingStatus } from "../actions/spinner.action";
import AppState from "../app.state";
import { ADMINSITER_USER, ASSIGNED_RESTRICTION, DASH_BOARD, FastForm, OVER_VIEW, PROFILE_SUCCESS, RETRIEVED_STAFFS, SEARCH_SUCCESS, SERARCH_USER, STAFF_CREATION, STAFF_CREATION_SUCCESS, STAFFS, START_PROFILE, SUBSCRIBE, UPDATE_USER, USER_ADMINISTRATION, USER_RESTRICTION, WITHDRAW_USER } from "../actions/user.actions";
import { UserService } from "../../service/user.service";
import { STAFF_SUCCESS, USER_PROFILE_SUCCESS, USER_SEARCH_START } from "../constants/user.constant";
import { ToastrService } from "ngx-toastr";

@Injectable({
    providedIn: 'root'
})

export class UserEffect {

    private actions$ = inject(Actions);
    private userService = inject(UserService);
    private store = inject(Store<AppState>);
    private router = inject(Router)
    // private toastr!: ToastrService
    constructor(private toastr: ToastrService){}   

    currentUrl!: string;

  
    profile$ = createEffect(() => {
      return this.actions$.pipe(
        ofType(START_PROFILE),
          switchMap((action) => 
           {
            return this.userService.profile(action.user)
             .pipe(
                map((data) => 
                {
                  this.store.dispatch(SetErrorMessage({ msg: "successful", statusCode: 200, operation: "user-profile"  }))
                  this.store.dispatch(SetLoadingStatus({ loader: { loading: false, statusCode: 400  } }))
                  return PROFILE_SUCCESS({ user: data?.user });
                }
              ),
              catchError((errMsg: any) => 
                {
                  this.store.dispatch(SetErrorMessage({ msg: errMsg?.error?.message?.message, statusCode: errMsg?.error?.message?.statusCode, operation: "user-profile"  }))
                  this.store.dispatch(SetLoadingStatus({ loader: { loading: false, statusCode: 400  } }))
                  return of();
                }
              )
            )
          })
      )
    })

    profileRedirect$ = createEffect(() => {
      return this.actions$.pipe(
        ofType(USER_PROFILE_SUCCESS),
          tap((action) => {
            // this.router.navigate([window.location.pathname])
          })
        )
    }, { dispatch: false })

  
    search$ = createEffect(() => 
     {
       return this.actions$.pipe(
        ofType(SERARCH_USER),
          switchMap((action) => 
           {
            return this.userService.search(action.keyword)
             .pipe(
                map((data) => 
                {
                  const result = data ? data?.data : ['1']
                  const status = data ? 200 : 400
                  this.store.dispatch(SetErrorMessage({ msg: "successful", statusCode: 200, operation: "search-result"  }))
                  this.store.dispatch(SetLoadingStatus({ loader: { loading: false, statusCode: status  } }))
                  return SEARCH_SUCCESS({ profile: result });
              }),
              catchError((errMsg: any) => 
                {
                  this.store.dispatch(SetErrorMessage({ msg: errMsg?.error?.message?.message, statusCode: errMsg?.error?.message?.statusCode, operation: "user-profile"  }))
                  this.store.dispatch(SetLoadingStatus({ loader: { loading: false, statusCode: 400  } }))
                  return of();
                }
              )
            )
          })
      )
    })
  
    newsletter$ = createEffect(() => {
      return this.actions$.pipe(
        ofType(SUBSCRIBE),
          switchMap((action) => 
           {
            return this.userService.newsletter(action.email)
             .pipe(
                tap(
                  {
                    next: (data) => { this.toastr.success(data?.message) },
                    error: (err) => { 
                      this.toastr.error( err?.error?.message, 'Error subscribing'),
                      this.store.dispatch(SetLoadingStatus({ loader: { loading: false, statusCode: 400, page: 'letter-for-user'  } }))
                    },
                    complete: () => { 
                        this.store.dispatch(SetLoadingStatus({ loader: { loading: true, statusCode: 200, page: 'letter-for-user' } })) 
                    }
                  }
                )
                // finalize(() => 
                //   {
                    
                //   }
                // )
              )
           }
        )
      )
    }, { dispatch: false })

    fastResponse$ = createEffect(() => {
      return this.actions$.pipe(
        ofType(FastForm),
          switchMap((action) => 
           {
            return this.userService.fastForm(action.firstname, action.surname, action.phone, action.email, action.message)
             .pipe(
                tap(
                  {
                    next: (data) => { this.toastr.success(data?.message) },
                    error: (err) => { 
                      this.toastr.error( err?.error?.message, 'Message failed'),
                      this.store.dispatch(SetLoadingStatus({ loader: { loading: false, statusCode: 400, page: 'fast-response'  } }))
                    },
                    complete: () => { 
                        this.store.dispatch(SetLoadingStatus({ loader: { loading: false, statusCode: 200 } })) 
                    }
                  }
                )
                // finalize(() => 
                //   {
                    
                //   }
                // )
              )
           }
        )
      )
    }, { dispatch: false })


    staffs$ = createEffect(() => {
      return this.actions$.pipe(
        ofType(STAFFS),
          switchMap(() => 
           {
            return this.userService.staffs()
             .pipe(
                map((data) => 
                {
                  const transformedData = data?.data?.map((item: any) => ({
                    ...item,
                    assign: { user: item?._id, _id: item?.role?._id, name: item?.role?.name, passport: item?.passport },
                    withdraw: { user: item?._id, _id: item?.role?._id, name: item?.role?.name },
                    edit: { user: item?._id, firstname: item?.firstname, surname: item?.surname, phone: item?.phone, email: item?.email, department: item?.department?._id  },
                    act: { user: item?._id },
                    view: item?._id
                  }))
                  this.store.dispatch(SetErrorMessage({ msg: "successful", statusCode: 200, operation: "user-profile"  }))
                  this.store.dispatch(SetLoadingStatus({ loader: { loading: false, statusCode: 200, page: 'staffs'  } }))
                  return RETRIEVED_STAFFS({ user: transformedData });
              }),
              catchError((errMsg: any) => 
                {
                  this.store.dispatch(SetErrorMessage({ msg: errMsg?.error?.message?.message, statusCode: errMsg?.error?.message?.statusCode, operation: "user-profile"  }))
                  this.store.dispatch(SetLoadingStatus({ loader: { loading: false, statusCode: 400  } }))
                  return of();
                }
              )
            )
          })
      )
    })
    
    createStaff$ = createEffect(() => {
      return this.actions$.pipe(
          ofType(STAFF_CREATION),
          exhaustMap((action) => {
            return this.userService.createStaff(action?.user)
               .pipe(
                  map((data) => 
                  {
                    this.store.dispatch(SetErrorMessage({ msg: data?.message, statusCode: data?.statusCode, operation: "register-user"  }))
                    this.store.dispatch(SetLoadingStatus({ loader: { loading: false, statusCode: 0, page: 'create-staff' }}))
                    return STAFFS()
                  }),
                  catchError((err: any) => 
                    {
                      this.store.dispatch(SetErrorMessage({ msg: err.error?.message, statusCode: err.error?.statusCode, operation: "register-user"  }))
                      this.store.dispatch(SetLoadingStatus({ loader: { loading: false, statusCode: 0 }}))
                      return of();
                    }
                  )
              )
           })
          )
    })
    
    updateStaff$ = createEffect(() => {
      return this.actions$.pipe(
          ofType(UPDATE_USER),
          exhaustMap((action) => {
            return this.userService.updateStaff(action?.user)
               .pipe(
                  map((data) => 
                  {
                    this.store.dispatch(SetErrorMessage({ msg: data?.message, statusCode: data?.statusCode, operation: "register-user"  }))
                    this.store.dispatch(SetLoadingStatus({ loader: { loading: false, statusCode: 0, page: 'create-staff' }}))
                    return STAFFS()
                  }),
                  catchError((err: any) => 
                    {
                      this.store.dispatch(SetErrorMessage({ msg: err.error?.message, statusCode: err.error?.statusCode, operation: "register-user"  }))
                      this.store.dispatch(SetLoadingStatus({ loader: { loading: false, statusCode: 0 }}))
                      return of();
                    }
                  )
              )
           })
          )
    })
    
    administerStaff$ = createEffect(() => {
      return this.actions$.pipe(
          ofType(ADMINSITER_USER),
          exhaustMap((action) => {
            return this.userService.adminster(action?.user, action?.role)
               .pipe(
                  map((data) => 
                  {
                    this.store.dispatch(SetErrorMessage({ msg: data?.message, statusCode: data?.statusCode, operation: "administer-user"  }))
                    this.store.dispatch(SetLoadingStatus({ loader: { loading: false, statusCode: 0, page: 'user-administration' }}))
                    return STAFFS()
                  }),
                  catchError((err: any) => 
                    {
                      this.store.dispatch(SetErrorMessage({ msg: err.error?.message, statusCode: err.error?.statusCode, operation: "administer-user"  }))
                      this.store.dispatch(SetLoadingStatus({ loader: { loading: false, statusCode: 0, page: 'user-administration' }}))
                      return of();
                    }
                  )
              )
           })
          )
    }) 

    withdraw$ = createEffect(() => {
      return this.actions$.pipe(
          ofType(WITHDRAW_USER),
          exhaustMap((action) => {
            return this.userService.withdraw(action?.user)
               .pipe(
                  map((data) => 
                  {
                    this.store.dispatch(SetErrorMessage({ msg: data?.message, statusCode: data?.statusCode, operation: "administer-user"  }))
                    this.store.dispatch(SetLoadingStatus({ loader: { loading: false, statusCode: 0, page: 'user-administration' }}))
                    return STAFFS()
                  }),
                  catchError((err: any) => 
                    {
                      this.store.dispatch(SetErrorMessage({ msg: err.error?.message, statusCode: err.error?.statusCode, operation: "administer-user"  }))
                      this.store.dispatch(SetLoadingStatus({ loader: { loading: false, statusCode: 0, page: 'user-administration' }}))
                      return of();
                    }
                  )
              )
           })
          )
    })     
    
    restrictUsertaff$ = createEffect(() => {
      return this.actions$.pipe(
          ofType(USER_RESTRICTION),
          exhaustMap((action) => {
            return this.userService.restrict(action?.user, action?.status)
               .pipe(
                  map((data) => 
                  {
                    this.store.dispatch(SetErrorMessage({ msg: data?.message, statusCode: data?.statusCode, operation: "administer-user"  }))
                    this.store.dispatch(SetLoadingStatus({ loader: { loading: false, statusCode: 0, page: 'user-administration' }}))
                    return STAFFS()
                  }),
                  catchError((err: any) => 
                    {
                      this.store.dispatch(SetErrorMessage({ msg: err.error?.message, statusCode: err.error?.statusCode, operation: "administer-user"  }))
                      this.store.dispatch(SetLoadingStatus({ loader: { loading: false, statusCode: 0, page: 'user-administration' }}))
                      return of();
                    }
                  )
              )
           })
          )
    })    
    
    dashboard$ = createEffect(() => {
      return this.actions$.pipe(
          ofType(DASH_BOARD),
          exhaustMap(() => {
            return this.userService.dashboard()
               .pipe(
                  map((data) => 
                  {
                    this.store.dispatch(SetErrorMessage({ msg: data?.message, statusCode: data?.statusCode, operation: "overview"  }))
                    this.store.dispatch(SetLoadingStatus({ loader: { loading: false, statusCode: 0, page: 'dashboard' }}))
                    return OVER_VIEW({ overview: data })
                  }),
                  catchError((err: any) => 
                    {
                      this.store.dispatch(SetErrorMessage({ msg: err.error?.message, statusCode: err.error?.statusCode, operation: "overview"  }))
                      this.store.dispatch(SetLoadingStatus({ loader: { loading: false, statusCode: 0, page: 'dashboard' }}))
                      return of();
                    }
                  )
              )
           })
          )
    })     


}