import { Action, createReducer, on } from "@ngrx/store";
import { START_USER_TYPE, USER_TYPE_SUCCESS } from "../../actions/administration/user-type.actions";

interface IUserTypeModel 
{
    name: string
    description: string
}

interface IUserType 
{
    user_type: IUserTypeModel[]
}

const InitialState: IUserType = 
{
    user_type: []
}


const _userType = createReducer(InitialState,    
    on(START_USER_TYPE, (state:any, action: any) => {
        
        return {
            ...state,
            user_type: action
        }
    }),
    on(USER_TYPE_SUCCESS, (state: any, action: any) => 
    {
        return {
            ...state,
            user_type: action?.user_type
        }
    }) 
)

export function UserTypeReducer(state: any, action: Action)
{
    return _userType(state, action)
}