import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VideoCallsComponent } from './video-calls.component';

describe('VideoCallsComponent', () => {
  let component: VideoCallsComponent;
  let fixture: ComponentFixture<VideoCallsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [VideoCallsComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(VideoCallsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
