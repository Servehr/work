 import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs"
import { environment } from "../../environments/environment.development";
import { DatabaseService } from "./db/database.service";

@Injectable({
    providedIn: "root"
})
export class UserService {

    constructor(private _http: HttpClient, private dbService: DatabaseService){}

    profile(user: string) : Observable<any> 
    {
      // const { firstname, surname, phone, email, category} = user
      return this._http.get<any>(`${environment.url}profile/${user}`);
    }

    search(keyword: string) : Observable<any> 
    {
      return this._http.get<any>(`${environment.url}user/${keyword}`);
    }

    newsletter(email: string) : Observable<any> 
    {
      return this._http.post<any>(`${environment.url}user/subscribe`, { email });
    }

    fastForm(firstname: string, surname: string, phone: string, email: string, message: string) : Observable<any> 
    {
      return this._http.post<any>(`${environment.url}user/fast-response`, { firstname, surname, phone, email, message });
    }
    
    staffs() : Observable<any> 
    {
      return this._http.get<any>(`${environment.url}user/staffs`);
    }    

    createStaff(user: any): Observable<any>
    {
      return this._http.post<any>(`${environment.url}user/create-staff`, { user: user })
    } 

    updateStaff(user: any): Observable<any>
    {
      return this._http.put<any>(`${environment.url}user/update-staff`, { user: user })
    }

    adminster(user: string, role: string): Observable<any>
    {
      return this._http.put<any>(`${environment.url}user/administer`, { user: user, role: role })
    }

    withdraw(user: string): Observable<any>
    {
      return this._http.put<any>(`${environment.url}user/withdraw`, { user: user })
    }

    restrict(user: string, status: string): Observable<any>
    {
      return this._http.put<any>(`${environment.url}user/act`, { user: user, status: status })
    }

    dashboard(): Observable<any>
    {
      return this._http.get<any>(`${environment.url}user/dashboard`)
    }

}