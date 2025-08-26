import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RequestsWrapperComponent } from './requests-wrapper.component';

describe('RequestsWrapperComponent', () => {
  let component: RequestsWrapperComponent;
  let fixture: ComponentFixture<RequestsWrapperComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [RequestsWrapperComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(RequestsWrapperComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
