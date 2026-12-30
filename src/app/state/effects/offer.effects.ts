import { inject, Injectable } from "@angular/core";
import { Actions, createEffect, ofType } from "@ngrx/effects";
import { catchError, map, switchMap, tap } from "rxjs/operators";
import { of } from "rxjs";
import { Store } from "@ngrx/store";
import { SetErrorMessage, SetLoadingStatus } from "../actions/spinner.action";
import AppState from "../app.state";
import { OfferService } from "../../service/offer.service";
import { GET_OFFER_DETAIL, GET_OFFERS, OFFER_DETAIL_REVIEW, OFFER_SUCCESS, OFFERs_PLACED, POST_OFFER } from "../actions/offer.actions";
import { ToastrService } from "ngx-toastr";


@Injectable({
    providedIn: 'root'
})

export class OfferEffect {

    private actions$ = inject(Actions);
    private offerService = inject(OfferService);
    private store = inject(Store<AppState>);

    constructor(private toastr: ToastrService){} 

    currentUrl!: string;

    offers$ = createEffect(() => {
      return this.actions$.pipe(
        ofType(GET_OFFERS),
          switchMap((action) => 
           {
            return this.offerService.offers(action?.page, action?.limit)
             .pipe(
                map((data) => 
                {
                  const transformedData = (data?.data?.data ?? []).map((item: any) => (
                  {
                    ...item,
                    percentage: { amount: (item?.amount * 0.15) },
                    technicianRequest: item?.request?.length,
                    comments: item?.comments ? item?.comments?.length : 0
                  }))
                  this.store.dispatch(SetErrorMessage({ msg: "successful", statusCode: 200, operation: "get-offer"  }))
                  this.store.dispatch(SetLoadingStatus({ loader: { loading: false, statusCode: 200, page: 'get-offer' }}))
                  return OFFERs_PLACED({ offer: transformedData });
                }
              ),
              catchError((errMsg: any) => 
                {
                  this.store.dispatch(SetErrorMessage({ msg: "nnnn", statusCode: errMsg?.status, operation: "get-offer"  }))
                  this.store.dispatch(SetLoadingStatus({ loader: { loading: false, statusCode: 400, page: 'get-offer' }}))
                  return of();
                }
              )
            )
          })
      )
    })     
  

    newOffer$ = createEffect(() => {
      return this.actions$.pipe(
        ofType(POST_OFFER),
          switchMap((action) => 
           {
            return this.offerService.offer(action)
             .pipe(
                map((data) => 
                {
                  this.toastr.success('Pending verification from admin', 'Offer Posted'),
                  this.store.dispatch(SetErrorMessage({ msg: "successful", statusCode: 200, operation: "post-offer"  }))
                  this.store.dispatch(SetLoadingStatus({ loader: { loading: false, statusCode: 200, page: 'post-offer' }}))
                  return OFFER_SUCCESS();
                }
              ),
              catchError((errMsg: any) => 
                {
                  this.store.dispatch(SetErrorMessage({ msg: errMsg?.msg, statusCode: errMsg?.status, operation: "post-offer"  }))
                  this.store.dispatch(SetLoadingStatus({ loader: { loading: false, statusCode: 400, page: 'post-offer' }}))
                  return of();
                }
              )
            )
          })
      )
    }) 
    

    // offerRedirect$ = createEffect(() => {
    //   return this.actions$.pipe(
    //     ofType(USER_PROFILE_SUCCESS),
    //       tap((action) => {
    //         // this.router.navigate([window.location.pathname])
    //       })
    //     )
    // }, { dispatch: false })  

    offerDetail$ = createEffect(() => {
      return this.actions$.pipe(
        ofType(GET_OFFER_DETAIL),
          switchMap((action) => 
           {
            return this.offerService.offerDetail(action?.offerDetail)
             .pipe(
                map((data) => 
                {
                  this.store.dispatch(SetErrorMessage({ msg: "successful", statusCode: 200, operation: "get-offer-detail"  }))
                  this.store.dispatch(SetLoadingStatus({ loader: { loading: false, statusCode: 200, page: 'get-offer-detail' }}))
                  return OFFER_DETAIL_REVIEW({ offerDetail: data?.data[0] });
                }
              ),
              catchError((errMsg: any) => 
                {
                  this.store.dispatch(SetErrorMessage({ msg: errMsg?.msg, statusCode: errMsg?.status, operation: "get-offer-detail"  }))
                  this.store.dispatch(SetLoadingStatus({ loader: { loading: false, statusCode: 400, page: 'get-offer-detail' }}))
                  return of();
                }
              )
            )
          })
      )
    })   
      

}