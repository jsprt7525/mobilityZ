import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MGlobalSettingsWrapperComponent } from './global-settings-wrapper.component';

describe('GlobalSettingsWrapperComponent', () => {
  let component: MGlobalSettingsWrapperComponent;
  let fixture: ComponentFixture<MGlobalSettingsWrapperComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [MGlobalSettingsWrapperComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(MGlobalSettingsWrapperComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
