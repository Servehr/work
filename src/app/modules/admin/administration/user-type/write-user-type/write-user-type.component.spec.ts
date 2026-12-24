import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WriteUserTypeComponent } from './write-user-type.component';

describe('WriteUserTypeComponent', () => {
  let component: WriteUserTypeComponent;
  let fixture: ComponentFixture<WriteUserTypeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WriteUserTypeComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(WriteUserTypeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
