import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AuthorizeReviewedOfferComponent } from './authorize-reviewed-offer.component';

describe('AuthorizeReviewedOfferComponent', () => {
  let component: AuthorizeReviewedOfferComponent;
  let fixture: ComponentFixture<AuthorizeReviewedOfferComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AuthorizeReviewedOfferComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AuthorizeReviewedOfferComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
