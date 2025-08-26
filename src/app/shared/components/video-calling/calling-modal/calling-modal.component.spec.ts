import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CallingModalComponent } from './calling-modal.component';

describe('CallingModalComponent', () => {
  let component: CallingModalComponent;
  let fixture: ComponentFixture<CallingModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CallingModalComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(CallingModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
