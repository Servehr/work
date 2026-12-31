import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RateOfferComponent } from './rate-offer.component';

describe('RateOfferComponent', () => {
  let component: RateOfferComponent;
  let fixture: ComponentFixture<RateOfferComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RateOfferComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RateOfferComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
