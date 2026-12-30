import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HyperlinkNavigateToComponent } from './hyperlink-navigate-to.component';

describe('HyperlinkNavigateToComponent', () => {
  let component: HyperlinkNavigateToComponent;
  let fixture: ComponentFixture<HyperlinkNavigateToComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HyperlinkNavigateToComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HyperlinkNavigateToComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
