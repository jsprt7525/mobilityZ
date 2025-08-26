import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MOtpComponent } from './otp.component';

describe('MOtpComponent', () => {
  let component: MOtpComponent;
  let fixture: ComponentFixture<MOtpComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [MOtpComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(MOtpComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
