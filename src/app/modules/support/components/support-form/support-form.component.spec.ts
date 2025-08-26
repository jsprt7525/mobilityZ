import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MSupportFormComponent } from './support-form.component';

describe('SupportFormComponent', () => {
  let component: MSupportFormComponent;
  let fixture: ComponentFixture<MSupportFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [MSupportFormComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(MSupportFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
