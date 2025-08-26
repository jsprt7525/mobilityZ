import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DoctorNewPasswordComponent } from './doctor-new-password.component';

describe('DoctorNewPasswordComponent', () => {
  let component: DoctorNewPasswordComponent;
  let fixture: ComponentFixture<DoctorNewPasswordComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DoctorNewPasswordComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(DoctorNewPasswordComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
