import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MGlobalSettingsComponent } from './global-settings.component';

describe('GlobalSettingsComponent', () => {
  let component: MGlobalSettingsComponent;
  let fixture: ComponentFixture<MGlobalSettingsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [MGlobalSettingsComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(MGlobalSettingsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
