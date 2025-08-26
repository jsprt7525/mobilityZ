import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MChangePasswordComponent } from './change-password.component';

describe('ChangePasswordComponent', () => {
  let component: MChangePasswordComponent;
  let fixture: ComponentFixture<MChangePasswordComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [MChangePasswordComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(MChangePasswordComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
