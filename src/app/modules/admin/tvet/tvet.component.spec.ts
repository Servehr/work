import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TvetComponent } from './tvet.component';

describe('TvetComponent', () => {
  let component: TvetComponent;
  let fixture: ComponentFixture<TvetComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TvetComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TvetComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
