import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MAvailableDoctors } from './available-doctors.component';

describe('AddAppointmentComponent', () => {
  let component: MAvailableDoctors;
  let fixture: ComponentFixture<MAvailableDoctors>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [MAvailableDoctors]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(MAvailableDoctors);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
