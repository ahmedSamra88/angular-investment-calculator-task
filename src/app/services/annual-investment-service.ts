import { computed, Injectable, signal } from '@angular/core';
import { AnnualDataModel } from '../models/annual-data-model';
import { calculateInvestmentResults } from '../helper/investment-results';
import { InvestmentModel } from '../models/investment-model';

@Injectable({
  providedIn: 'root'
})
export class AnnualInvestmentService {
  investmaneData=signal<InvestmentModel>({
    annualInvestment:0,
    duration:0,
    expectedReturn:0,
    initialInvestment:0
  });
  // calculate annual data from investment model
  annualData=computed(()=>calculateInvestmentResults(this.investmaneData()))
  

  
}
