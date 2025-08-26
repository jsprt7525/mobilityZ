import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MAppointmentsWrapperComponent } from './appointments-wrapper.component';

describe('AppointmentsWrapperComponent', () => {
  let component: MAppointmentsWrapperComponent;
  let fixture: ComponentFixture<MAppointmentsWrapperComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [MAppointmentsWrapperComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(MAppointmentsWrapperComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
