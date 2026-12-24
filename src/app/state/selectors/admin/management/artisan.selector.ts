
import { createFeatureSelector, createSelector } from '@ngrx/store';
import { ARTISAN_STATE_NAME } from '../../../constants/management/artisan';


const getArtisans = createFeatureSelector<any>(ARTISAN_STATE_NAME)

export const getAllArtisan = createSelector(getArtisans, state => {
    return state
})