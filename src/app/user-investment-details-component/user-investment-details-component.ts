import { Component, computed, signal } from '@angular/core';
import { AnnualDataModel } from '../models/annual-data-model';
import { AnnualInvestmentService } from '../services/annual-investment-service';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-user-investment-details-component',
  imports: [CurrencyPipe],
  templateUrl: './user-investment-details-component.html',
  styleUrl: './user-investment-details-component.css',
})
export class UserInvestmentDetailsComponent {
  annualInvesmentCalculation = computed<AnnualDataModel[]>(() => this.service.annualData());
  constructor(private service:AnnualInvestmentService){}
}
