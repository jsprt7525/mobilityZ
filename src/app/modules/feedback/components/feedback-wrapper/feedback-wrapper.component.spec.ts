import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MFeedbackWrapperComponent } from './feedback-wrapper.component';

describe('FeedbackWrapperComponent', () => {
  let component: MFeedbackWrapperComponent;
  let fixture: ComponentFixture<MFeedbackWrapperComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [MFeedbackWrapperComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(MFeedbackWrapperComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
