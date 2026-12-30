import { AuthResponse } from "./response/AuthResponse";
import { Spinner } from "./models/spinner.model";
import { Msg } from "./models/msg";
import { AuthReducer } from "./reducer/auth.reducer";
import { spinReducer } from "./reducer/spinner.reducer";
import { MessageReducer } from "./reducer/message.reducer";
import { routerReducer, RouterReducerState } from "@ngrx/router-store";
import { userReducer } from "./reducer/user.reducer";
import { SuggestionReducer } from "./reducer/suggestion.reducer";
import { Profile } from "./models/profile";
import { ArtisanReducer } from "./reducer/management/artisan.reducer";
import { DivisionReducer } from "./reducer/management/division.reducer.";
import { RoleReducer } from "./reducer/management/role.reducer.";
import { DepartmentReducer } from "./reducer/management/department.reducer";
import { RexourceReducer } from "./reducer/management/rexource.reducer";
import { PageReducer } from "./reducer/management/page.reducer";
import { AboutReducer } from "./reducer/cms/about.reducer";
import { AktionReducer } from "./reducer/management/aktion.reducer";
import { UserTypeReducer } from "./reducer/adminstrator/user-type.reducer";
import { offerReducer } from "./reducer/offer.reducer";


export default interface AppState 
{
   router: RouterReducerState<any>
   auth: AuthResponse
   loader: Spinner
   msg: Msg
   profile: Profile
   search: any
   artisan: any,
   userType: any,
   divisions: any
   roles: any
   department: any
   rexources: any
   pages: any
   aboutus: any
   aktions: any
}


export const AppReducer = 
{
   router: routerReducer,
   authState: AuthReducer,
   spinState: spinReducer,
   msgState: MessageReducer,
   userState: userReducer,
   suggestionState: SuggestionReducer,
   artisanState: ArtisanReducer,
   divisionState: DivisionReducer,
   roleState: RoleReducer,
   departmentState: DepartmentReducer,
   rexourceState: RexourceReducer,
   pageState: PageReducer,
   aboutState: AboutReducer,
   aktionState: AktionReducer,
   userTypeState: UserTypeReducer,
   offerState: offerReducer
}