import { Action, createReducer, on } from "@ngrx/store"
import { OfferInitialState } from "../initials/initial.offer.state"
import { GET_OFFERS, OFFER_DETAIL_REVIEW, OFFERs_PLACED } from "../actions/offer.actions"


const _offerReducer = createReducer(

   OfferInitialState, 
   on(GET_OFFERS, (state: any, action: any) => 
    {
        return {
            ...state
        }
    }
   ),
   on(OFFERs_PLACED, (state: any, { offer }) => 
    {
        return {
            ...state,
            offer
        }  
    }
   ),
   on(OFFER_DETAIL_REVIEW, (state: any, { offerDetail }) => 
    {
        return {
            ...state,
            offerDetail
        }  
    }
   )
)



export function offerReducer(state: any, action: Action)
{
   return _offerReducer(state, action)
}