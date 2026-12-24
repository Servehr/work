
import { createFeatureSelector, createSelector } from '@ngrx/store';
import { USER_TYPE_STATE_NAME } from '../../../constants/adminstration/user-type';


const getUserTypes = createFeatureSelector<any>(USER_TYPE_STATE_NAME)

export const getAllSetOfUser = createSelector(getUserTypes, state => {
    return state
})