import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ShowInterestInOfferComponent } from './show-interest-in-offer.component';

describe('ShowInterestInOfferComponent', () => {
  let component: ShowInterestInOfferComponent;
  let fixture: ComponentFixture<ShowInterestInOfferComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ShowInterestInOfferComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ShowInterestInOfferComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
