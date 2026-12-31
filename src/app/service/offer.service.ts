 import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs"
import { environment } from "../../environments/environment.development";

@Injectable({
    providedIn: "root"
})
export class OfferService {

    constructor(private _http: HttpClient){}

    offers(page?: number, limit?: number) : Observable<any> 
    {
      return this._http.get<any>(`${environment.url}offer?page=${page}&limit=${limit}`);
    }
    
    offer(offer: any) : Observable<any> 
    {
      return this._http.post<any>(`${environment.url}offer/new`, { offer });
    }
    
    offerDetail(offer: string) : Observable<any> 
    {console.log(offer)
      return this._http.get<any>(`${environment.url}offer/detail/${offer}`);
    }

    authorizeUserOffer(offer: string): Observable<any>
    {
      return this._http.put<any>(`${environment.url}offer/authorize`, { offer })
    }

}