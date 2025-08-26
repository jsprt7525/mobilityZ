import { TestBed } from '@angular/core/testing';

import { AppointmentsHelperService } from './appointments-helper.service';

describe('AppointmentsHelperService', () => {
  let service: AppointmentsHelperService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AppointmentsHelperService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
