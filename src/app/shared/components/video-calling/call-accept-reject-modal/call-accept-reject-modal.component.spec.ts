import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CallAcceptRejectModalComponent } from './call-accept-reject-modal.component';

describe('CallAcceptRejectModalComponent', () => {
  let component: CallAcceptRejectModalComponent;
  let fixture: ComponentFixture<CallAcceptRejectModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CallAcceptRejectModalComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(CallAcceptRejectModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
