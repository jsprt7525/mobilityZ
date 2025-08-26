import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MUpdateConsentPdfComponent } from './update-consent-pdf.component';

describe('UpdateConsentPdfComponent', () => {
  let component: MUpdateConsentPdfComponent;
  let fixture: ComponentFixture<MUpdateConsentPdfComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [MUpdateConsentPdfComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(MUpdateConsentPdfComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
