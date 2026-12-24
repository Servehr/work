import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RemoveUserTypeComponent } from './remove-user-type.component';

describe('RemoveUserTypeComponent', () => {
  let component: RemoveUserTypeComponent;
  let fixture: ComponentFixture<RemoveUserTypeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RemoveUserTypeComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RemoveUserTypeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
