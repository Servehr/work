import { Component, DestroyRef, inject, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Store } from '@ngrx/store';
import AppState from './state/app.state';
import { PASS_THE_TOKEN } from './state/actions/auth.actions';
import { map, Observable, switchMap } from 'rxjs';
import { GeolocationService } from './util/location/geolocation.service';
import { DatabaseService } from './service/db/database.service';
import { ArtisanService } from './service/management/artisan.service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { PopupComponent } from './modules/popup/popup.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, PopupComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent implements OnInit {

  title = 'Technicians Work';

  lat: number | undefined;
  lng: number | undefined;

  store = inject(Store<AppState>)
  geolocationService = inject(GeolocationService)
  artisans = inject(ArtisanService)
  dbService = inject(DatabaseService)
  private destroyRef = inject(DestroyRef);

  ngOnInit(): void 
  {
    this.getArtisans()
    this.getGeoLocation()
    this.store.dispatch(PASS_THE_TOKEN())
    const locale = navigator.language
    // alert(locale)
  }

  getGeoLocation() 
  {
    this.geolocationService.getCurrentPosition().subscribe({
      next: (position) => {
       this.saveUserLocation(position.coords.latitude, position.coords.longitude)
      },
      error: (error) => {
       console.error('Error getting geolocation:', error);
      },
    });
  }

  async getArtisans()
  {
    this.artisans.artisans()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (data) => 
        { 
          this.saveArtisan(data?.data?.data)
        },
        error: (err) => console.error('Failed to load user', err)
    })
  }

  async saveArtisan(artisans: any)
  {
    await this.dbService.clearStoredArtisan()
    await this.dbService.storeArtisan(artisans)    
  }

  saveUserLocation = async (longitude: any, latitude: any) => 
  {
     const currentLocation = { longitude, latitude }
     await this.dbService.clearUserCurrentPosition()
     await this.dbService.userLocation(currentLocation)
    //  await this.dbService.getUserLocation()
  }




  
}
