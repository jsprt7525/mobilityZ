import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MPatientDocumentsComponent } from './patient-documents.component';

describe('MPatientDocumentsComponent', () => {
  let component: MPatientDocumentsComponent;
  let fixture: ComponentFixture<MPatientDocumentsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [MPatientDocumentsComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(MPatientDocumentsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
