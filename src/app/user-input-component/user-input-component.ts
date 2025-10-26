import { Component, signal } from '@angular/core';
import { InvestmentModel } from '../models/investment-model';
import {FormsModule} from '@angular/forms';
import { AnnualInvestmentService } from '../services/annual-investment-service';

@Component({
  selector: 'app-user-input-component',
  imports: [FormsModule],
  templateUrl: './user-input-component.html',
  styleUrl: './user-input-component.css',
})
export class UserInputComponent {
  investmentData=signal<InvestmentModel>({
    annualInvestment:0,
    duration:5,
    expectedReturn:10,
    initialInvestment:0
  });
  constructor(private service:AnnualInvestmentService){}
    onCalculateAnualInvestment(){
      this.service.investmaneData.set(this.investmentData());
      this.investmentData.set({
      annualInvestment:0,
      duration:0,
      expectedReturn:0,
      initialInvestment:0
    });
  }
}
