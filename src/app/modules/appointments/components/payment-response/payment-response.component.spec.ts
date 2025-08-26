import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MPaymentResponseComponent } from './payment-response.component';

describe('PaymentResponseComponent', () => {
  let component: MPaymentResponseComponent;
  let fixture: ComponentFixture<MPaymentResponseComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [MPaymentResponseComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(MPaymentResponseComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
