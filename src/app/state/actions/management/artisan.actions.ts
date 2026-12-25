import { createAction, props } from "@ngrx/store";
import { ARTISAN_CREATION, ARTISAN_CREATION_SUCCESS, ARTISAN_REMOVE, ARTISAN_START, ARTISAN_UPDATE } from "../../constants/management/artisan";


interface IArtisan 
{
   id: string
   name: string 
   description: string
}

export const START_ARTISAN = createAction(ARTISAN_START, props<{page: number, limit: number}>())
export const ARTISAN_SUCCESS = createAction(ARTISAN_CREATION_SUCCESS, props<{ artisan: any }>())

export const REMOVE = createAction(ARTISAN_REMOVE, props<{ data: any }>())
export const REMOVE_ARTISAN = createAction(ARTISAN_REMOVE, props<{artisan: string, page: number, limit: number}>())

// export const RETRIEVE_ARTISAN = createAction(ARTISAN_SEARCH_START)
// export const ARTISAN_SUCCESS = createAction(ARTISAN_SEARCH_SUCCESS, props<{user: any}>())

export const CREATE_ARTISAN = createAction(ARTISAN_CREATION, props<{name: string, description: string, page: number, perPage: number}>())
export const UPDATE_ARTISAN = createAction(ARTISAN_UPDATE, props<{artisan: string, name: string, description: string, page: number, perPage: number}>())

