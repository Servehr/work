import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReportOfferComponent } from './report-offer.component';

describe('ReportOfferComponent', () => {
  let component: ReportOfferComponent;
  let fixture: ComponentFixture<ReportOfferComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReportOfferComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ReportOfferComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
