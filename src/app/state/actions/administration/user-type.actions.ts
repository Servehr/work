import { createAction, props } from "@ngrx/store";
import { USER_TYPE_START, USER_TYPE_CREATION_SUCCESS, USER_TYPE_REMOVE, USER_TYPE_CREATION, USER_TYPE_UPDATE } from "../../constants/adminstration/user-type";


interface IUserType 
{
   id: string
   name: string 
   description: string
}

export const START_USER_TYPE = createAction(USER_TYPE_START, props<{page: number, limit: number}>())
export const USER_TYPE_SUCCESS = createAction(USER_TYPE_CREATION_SUCCESS, props<{ user_type: any}>())

export const REMOVE = createAction(USER_TYPE_REMOVE, props<{ data: any }>())
export const REMOVE_USER_TYPE = createAction(USER_TYPE_REMOVE, props<{ userType: string, page: number, limit: number}>())

// export const RETRIEVE_ARTISAN = createAction(ARTISAN_SEARCH_START)
// export const ARTISAN_SUCCESS = createAction(ARTISAN_SEARCH_SUCCESS, props<{user: any}>())

export const CREATE_USER_TYPE = createAction(USER_TYPE_CREATION, props<{name: string, description: string, page: number, perPage: number}>())
export const UPDATE_USER_TYPE = createAction(USER_TYPE_UPDATE, props<{ userType: string, name: string, description: string, page: number, perPage: number}>())

