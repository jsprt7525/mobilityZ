import { TestBed } from '@angular/core/testing';

import { MAuthService } from './auth.service';

describe('AuthService', () => {
  let service: MAuthService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(MAuthService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
