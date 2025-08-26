import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MCommunityWrapperComponent } from './community-wrapper.component';

describe('CommunityWrapperComponent', () => {
  let component: MCommunityWrapperComponent;
  let fixture: ComponentFixture<MCommunityWrapperComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [MCommunityWrapperComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(MCommunityWrapperComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
