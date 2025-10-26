import { TestBed } from '@angular/core/testing';

import { AnnualInvestmentService } from './annual-investment-service';

describe('AnnualInvestmentService', () => {
  let service: AnnualInvestmentService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AnnualInvestmentService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
