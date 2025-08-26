import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MAssessmentComponent } from './assessment.component';

describe('AssessmentComponent', () => {
  let component: MAssessmentComponent;
  let fixture: ComponentFixture<MAssessmentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [MAssessmentComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(MAssessmentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
