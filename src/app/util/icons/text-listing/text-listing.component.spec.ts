import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TextListingComponent } from './text-listing.component';

describe('TextListingComponent', () => {
  let component: TextListingComponent;
  let fixture: ComponentFixture<TextListingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TextListingComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TextListingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
