import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MUserDetailsComponent } from './user-details.component';

describe('CommonProfileDetailsComponent', () => {
  let component: MUserDetailsComponent;
  let fixture: ComponentFixture<MUserDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [MUserDetailsComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(MUserDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
