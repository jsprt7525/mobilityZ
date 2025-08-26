import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MEmployerFormComponent } from './employer-form.component';

describe('EmployerFormComponent', () => {
  let component: MEmployerFormComponent;
  let fixture: ComponentFixture<MEmployerFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [MEmployerFormComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(MEmployerFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
