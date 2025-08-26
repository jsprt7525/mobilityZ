import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MBookAppointmentComponent } from './book-appointment.component';

describe('BookAppointmentComponent', () => {
  let component: MBookAppointmentComponent;
  let fixture: ComponentFixture<MBookAppointmentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [MBookAppointmentComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(MBookAppointmentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
