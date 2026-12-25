import { Action, createReducer, on } from "@ngrx/store"
import { UserProfileInitialState } from "../initials/initial.user.state"
import { OVER_VIEW, PROFILE_SUCCESS, RETRIEVED_STAFFS, SEARCH_SUCCESS, SERARCH_USER, START_PROFILE } from "../actions/user.actions"


const _userReducer = createReducer(UserProfileInitialState, 
   on(START_PROFILE, (state: any, action: any) => 
    {
        return {
            ...state,
            user: action.profile
        }
    }
   ),
   on(PROFILE_SUCCESS, (state: any, action: any) => 
    {
        return {
            ...state,
            user: action.user
        }  
    }
   ),
   on(SEARCH_SUCCESS, (state: any, action: any) => 
    {
        return {
            ...state,
            user: action.profile
        }  
    }),
   on(RETRIEVED_STAFFS, (state: any, action: any) => 
    {
        return {
            ...state,
            staff: action.user
        }  
    }
   ),
   on(RETRIEVED_STAFFS, (state: any, action: any) => 
    {
        return {
            ...state,
            staff: action.user
        }  
    }
   ),
   on(OVER_VIEW, (state: any, action: any) => 
    {
        return {
            ...state,
            dashboard: action.overview
        }     
    }
   )
)



export function userReducer(state: any, action: Action)
{
   return _userReducer(state, action)
}