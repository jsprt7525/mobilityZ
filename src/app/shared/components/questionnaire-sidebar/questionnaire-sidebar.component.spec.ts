import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MQuestionnaireSidebarComponent } from './questionnaire-sidebar.component';

describe('MQuestionnaireSidebarComponent', () => {
  let component: MQuestionnaireSidebarComponent;
  let fixture: ComponentFixture<MQuestionnaireSidebarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [MQuestionnaireSidebarComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(MQuestionnaireSidebarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
