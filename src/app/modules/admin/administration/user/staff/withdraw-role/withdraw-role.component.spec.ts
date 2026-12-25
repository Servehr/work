import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WithdrawRoleComponent } from './withdraw-role.component';

describe('WithdrawRoleComponent', () => {
  let component: WithdrawRoleComponent;
  let fixture: ComponentFixture<WithdrawRoleComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WithdrawRoleComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(WithdrawRoleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
