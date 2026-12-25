import { Action, createReducer, on } from "@ngrx/store";
import { ARTISAN_SUCCESS, START_ARTISAN } from "../../actions/management/artisan.actions";

interface IArtisanModel 
{
    name: string
    description: string
}

interface IArtisan 
{
    artisan: IArtisanModel[]
}

const InitialState: IArtisan = 
{
    artisan: []
}


const _artisan = createReducer(InitialState,    
    on(START_ARTISAN, (state:any, action: any) => {
        
        return {
            ...state
        }
    }),
    on(ARTISAN_SUCCESS, (state: any, { artisan }) => 
    {
        return {
            ...state,
            artisan
        }
    }) 
)

export function ArtisanReducer(state: any, action: Action)
{
    return _artisan(state, action)
}