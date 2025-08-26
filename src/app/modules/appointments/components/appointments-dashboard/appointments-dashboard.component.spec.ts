import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MAppointmentsDashboardComponent } from './appointments-dashboard.component';

describe('AppointmentsDashboardComponent', () => {
  let component: MAppointmentsDashboardComponent;
  let fixture: ComponentFixture<MAppointmentsDashboardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [MAppointmentsDashboardComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(MAppointmentsDashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
