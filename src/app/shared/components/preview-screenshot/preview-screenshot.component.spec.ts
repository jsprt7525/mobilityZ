import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PreviewScreenshotComponent } from './preview-screenshot.component';

describe('PreviewScreenshotComponent', () => {
  let component: PreviewScreenshotComponent;
  let fixture: ComponentFixture<PreviewScreenshotComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PreviewScreenshotComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(PreviewScreenshotComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
