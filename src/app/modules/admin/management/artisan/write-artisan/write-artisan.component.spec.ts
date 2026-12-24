import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WriteArtisanComponent } from './write-artisan.component';

describe('WriteArtisanComponent', () => {
  let component: WriteArtisanComponent;
  let fixture: ComponentFixture<WriteArtisanComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WriteArtisanComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(WriteArtisanComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
