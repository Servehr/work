 import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs"
import { environment } from "../../../environments/environment.development";

@Injectable({
    providedIn: "root"
})
export class UserTypeService {

    constructor(private _http: HttpClient){}

    userTypes(pagee: number, limit: number) : Observable<any> 
    {console.log("Service UserType")
      return this._http.get<any>(`${environment.url}user-type?page=${pagee}&limit=${limit}`);
    }
    
    create(name: string, description: string) : Observable<any> 
    {
      return this._http.post<any>(`${environment.url}user-type/create`, { name: name, description: description });
    }

    update(type: string, name: string, description: string) : Observable<any> 
    {
      return this._http.put<{action: string, name: string, description: string}>(`${environment.url}user-type/update`, { type: type, name: name, description: description });
    } 
    
    remove(userType: string) : Observable<any> 
    {
      return this._http.put<any>(`${environment.url}user-type/remove`, { userType: userType })
    }
    
}