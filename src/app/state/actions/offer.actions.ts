import { createAction, props } from "@ngrx/store";
import { ALL_OFFER, ALL_RETRIEVED_OFFER, NEW_CREATED_OFFER, NEW_OFFER, OFFER_DETAIL, REVIEWED_OFFER } from "../constants/offer.constant";


export const GET_OFFERS = createAction(ALL_OFFER, props<{page: number, limit: number}>())
export const OFFERs_PLACED = createAction(ALL_RETRIEVED_OFFER, props<{ offer: any }>())


export const POST_OFFER = createAction(NEW_OFFER, props<{ offer: any }>())
export const OFFER_SUCCESS = createAction(NEW_CREATED_OFFER)


export const GET_OFFER_DETAIL = createAction(OFFER_DETAIL, props<{ offerDetail: string }>())
export const OFFER_DETAIL_REVIEW = createAction(REVIEWED_OFFER, props<{ offerDetail: any }>())

