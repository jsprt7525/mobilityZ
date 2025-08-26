import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MFeedbackDashboardComponent } from './feedback-dashboard.component';

describe('MFeedbackDashboardComponent', () => {
  let component: MFeedbackDashboardComponent;
  let fixture: ComponentFixture<MFeedbackDashboardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [MFeedbackDashboardComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(MFeedbackDashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
