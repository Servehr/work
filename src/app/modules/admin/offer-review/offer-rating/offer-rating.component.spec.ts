import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OfferRatingComponent } from './offer-rating.component';

describe('OfferRatingComponent', () => {
  let component: OfferRatingComponent;
  let fixture: ComponentFixture<OfferRatingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OfferRatingComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OfferRatingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
