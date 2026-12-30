import { Dexie, Entity, EntityTable, Table } from 'dexie';


export interface IUser 
{
  id?: number
  userId: string
  firstname: string
  surname: string
  token: string
  uType: string
  firstTimer: boolean
  passport: string
}

export interface ILocation
{
   id?: string
   longitude: string
   latitude: string
}

export interface IArtisan
{
  workers: any
}

export class StorageDB extends Dexie 
{
  user!: Table<IUser, number>;  
  location!: Table<ILocation, number>;  
  artisans!: Table<IArtisan, number>; 

  constructor() {
    super('technicians-work')
    this.version(1000).stores(
      {
        user: '++id, userId, firstname, surname, token, uType, firstTimer, passport',
        location: '++id, longitude, latitude',
        artisans: '++id, workers'
      }
    );
  }
}

export const db = new StorageDB()