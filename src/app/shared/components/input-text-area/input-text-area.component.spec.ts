import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MInputTextAreaComponent } from './input-text-area.component';

describe('InputTextAreaComponent', () => {
  let component: MInputTextAreaComponent;
  let fixture: ComponentFixture<MInputTextAreaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [MInputTextAreaComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(MInputTextAreaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
