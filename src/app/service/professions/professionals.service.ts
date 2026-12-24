import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';


@Injectable({
  providedIn: 'root'
})
export class ProfessionalsService {

  constructor() { }

  private http = inject(HttpClient);
  public runtimeData: any;

  loadInitialData(): Promise<any> {
    return firstValueFrom(
      this.http.get('https://example.com')
    ).then(data => {
      this.runtimeData = data; // Save data for application-wide use
      return data;
    }).catch(error => {
      console.error('Failed to load critical data', error);
      // Optional: Redirect or handle error gracefully so the app still boots
    });
  }
}
