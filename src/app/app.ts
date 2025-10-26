import { Component } from '@angular/core';
import { HeaderComponent } from "./header-component/header-component";
import { UserInputComponent } from "./user-input-component/user-input-component";
import { UserInvestmentDetailsComponent } from "./user-investment-details-component/user-investment-details-component";

@Component({
  selector: 'app-root',
  imports: [HeaderComponent, UserInputComponent, UserInvestmentDetailsComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected title = 'investment-app';
}
