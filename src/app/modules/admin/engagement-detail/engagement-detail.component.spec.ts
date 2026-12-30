import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EngagementDetailComponent } from './engagement-detail.component';

describe('EngagementDetailComponent', () => {
  let component: EngagementDetailComponent;
  let fixture: ComponentFixture<EngagementDetailComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EngagementDetailComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EngagementDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
