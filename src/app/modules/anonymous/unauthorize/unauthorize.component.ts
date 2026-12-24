import { Component, inject } from '@angular/core';
import { DatabaseService } from '../../../service/db/database.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-unauthorize',
  standalone: true,
  imports: [],
  templateUrl: './unauthorize.component.html',
  styleUrl: './unauthorize.component.scss'
})
export class UnauthorizeComponent {

  db = inject(DatabaseService)
  router = inject(Router)


  constructor()
  {
    this.checkUser()  
  }

  checkUser = async () =>
  {
    const userType = await this.db.getUser()
    console.log(userType)
    if(userType[0]?.token !== undefined)
    {
      if(userType[0]?.uType === 'admin')
      {
        this.router.navigate(['/dashboad'])
      } else {
        this.router.navigate(['/user'])
      }
    } else {
       this.router.navigate(['/'])
    }
  }

}
