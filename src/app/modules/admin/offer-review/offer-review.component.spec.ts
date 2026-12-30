import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OfferReviewComponent } from './offer-review.component';

describe('OfferReviewComponent', () => {
  let component: OfferReviewComponent;
  let fixture: ComponentFixture<OfferReviewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OfferReviewComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OfferReviewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
