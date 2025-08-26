import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RemotePatientComponent } from './remote-patient.component';

describe('RemotePatientComponent', () => {
  let component: RemotePatientComponent;
  let fixture: ComponentFixture<RemotePatientComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [RemotePatientComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(RemotePatientComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
