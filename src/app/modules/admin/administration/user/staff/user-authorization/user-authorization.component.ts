import { Component, input, OnInit, output, signal } from '@angular/core';

@Component({
  selector: 'app-user-authorization',
  standalone: true,
  imports: [],
  templateUrl: './user-authorization.component.html',
  styleUrl: './user-authorization.component.scss'
})
export class UserAuthorizationComponent implements OnInit {

  readonly value = input<{ user: string, _id: string, name: string, passport: string }>({ user: '', _id: '', name: '', passport: '' })
  readonly clickEvent = output<{ user: string, roleId: string, roleName: string, passport: string }>()
  hasRole = signal<string>('')
  
  authorize(): void 
  {
    this.clickEvent.emit({ user: this.value()?.user, roleId: this.value()?._id, roleName: this.value()?.name, passport: this.value()?.passport })
  }

  Withdraw(): void
  {
    this.clickEvent.emit({ user: this.value()?.user, roleId: 'withdraw', roleName: this.value()?.name, passport: this.value()?.passport })    
  }

  async ngOnInit() 
  {
    this.hasRole.set(this.value().name)
  }

  ngDoCheck()
  {
    this.hasRole.set(this.value().name)
  }

}
