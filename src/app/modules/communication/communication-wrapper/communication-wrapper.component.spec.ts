import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MCommunicationWrapperComponent } from './communication-wrapper.component';

describe('CommunicationWrapperComponent', () => {
  let component: MCommunicationWrapperComponent;
  let fixture: ComponentFixture<MCommunicationWrapperComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [MCommunicationWrapperComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(MCommunicationWrapperComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
