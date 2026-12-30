import { Injectable } from '@angular/core';
import { db } from '../../db/storage';

@Injectable({
  providedIn: 'root'
})
export class DatabaseService {

  constructor() { }

  // { userId: string, firstname: string, surname: string, token: string }
  async newUser(user: { userId: string, firstname: string, surname: string, token: string, uType: string, firstTimer: boolean, passport: string }) 
  {
    try 
    {
      await db.user.add(user)
    } catch (error) {
      console.error('Error adding user => :', error)
    }
  }
  
  getUser() 
  {
    return db.user.toArray()
  }

  removeUser() 
  {
    return db.user.clear()
  }

  removeUsers(id: number) 
  {
    return db.user.delete(id)
  }

  // user location
  async userLocation(currentLocation: any) 
  {
    try 
    {
      await db.location.add(currentLocation)
    } catch (error) {
      console.error('Error adding user => :', error)
    }
  }

  async clearUserCurrentPosition() 
  {
    return await db.location.clear()
  }

  async getUserLocation() 
  {
    return await db.location.toArray()
  }

  // artisans
  async storeArtisan(workers: any) 
  {
    try 
    {
      await db.artisans.add(workers)
    } catch (error) {
      console.error('Error adding artisan => :', error)
    }
  }

  async clearStoredArtisan() 
  {
    return await db.artisans.clear()
  }

  async getStoredArtisan() 
  {
    return await db.artisans.toArray()
  }


}
