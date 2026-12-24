 import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs"
import { environment } from "../../../environments/environment.development";

@Injectable({
    providedIn: "root"
})
export class ArtisanService {

    constructor(private _http: HttpClient){}

    artisans(page?: number, limit?: number) : Observable<any> 
    {
      return this._http.get<any>(`${environment.url}artisan?page=${page}&limit=${limit}`);
    }
    
    create(name: string, description: string) : Observable<any> 
    {
      return this._http.post<any>(`${environment.url}artisan/create`, { name: name, description: description });
    }

    update(artisan: string, name: string, description: string) : Observable<any> 
    {
      return this._http.put<{artisan: string, name: string, description: string}>(`${environment.url}artisan/update`, { artisan: artisan, name: name, description: description });
    } 
    
    remove(value: string) : Observable<any> 
    {
      return this._http.put<any>(`${environment.url}artisan/remove`, { artisan: value })
    }    
}