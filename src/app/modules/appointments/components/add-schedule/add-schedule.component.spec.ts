import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MAddScheduleComponent } from './add-schedule.component';

describe('AddScheduleComponent', () => {
  let component: MAddScheduleComponent;
  let fixture: ComponentFixture<MAddScheduleComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [MAddScheduleComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(MAddScheduleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
