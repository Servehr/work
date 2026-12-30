 import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { timer } from "rxjs"
import { Store } from "@ngrx/store";
import AppState from "../state/app.state";
import { DatabaseService } from "./db/database.service";
import { BroadcastService } from "./util/broadcast.service";
import { PASS_THE_TOKEN } from "../state/actions/auth.actions";
import { Router } from "@angular/router";

@Injectable({
    providedIn: "root"
})
export class LogoutService {

  store = inject(Store<AppState>)
  dbService = inject(DatabaseService)
  broadcastService = inject(BroadcastService)
  router = inject(Router)

  takeOut$ = timer(1200)

  logoutBehaviour(state: string)
  {
    // this.logoutColor = state === 'over' ?  'blue' :  'red'
  }

  async logUserOut()
  {           
    await this.dbService.removeUser()
    this.takeOut$.subscribe(() =>
    {
      this.store.dispatch(PASS_THE_TOKEN())
      this.sendMessage()
      this.router.navigate(['auth/login'])
    })
  }
  
  sendMessage(): void 
  {
    const message = `User action at ${new Date().toLocaleTimeString()}`;
    this.broadcastService.publish(message);
  }   

}