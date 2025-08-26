import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MInputDialog } from './input-dialog.component';

describe('RejectSlotComponent', () => {
  let component: MInputDialog;
  let fixture: ComponentFixture<MInputDialog>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [MInputDialog]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(MInputDialog);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
