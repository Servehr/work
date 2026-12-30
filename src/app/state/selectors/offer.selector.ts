import { createFeatureSelector, createSelector } from '@ngrx/store';
import { OFFER_STATE_NAME } from '../constants/offer.constant';


const getOffers = createFeatureSelector<any>(OFFER_STATE_NAME)

export const getAllOffer = createSelector(getOffers, state => 
{
    return state.offer
})

const getOfferDetail = createFeatureSelector<any>(OFFER_STATE_NAME)

export const getDetailedOffer = createSelector(getOfferDetail, state => 
{
    return state.offerDetail
})