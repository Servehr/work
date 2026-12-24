import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RemoveArtisanComponent } from './remove-artisan.component';

describe('RemoveArtisanComponent', () => {
  let component: RemoveArtisanComponent;
  let fixture: ComponentFixture<RemoveArtisanComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RemoveArtisanComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RemoveArtisanComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
