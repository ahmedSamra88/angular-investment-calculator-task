import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserInvestmentDetailsComponent } from './user-investment-details-component';

describe('UserInvestmentDetailsComponent', () => {
  let component: UserInvestmentDetailsComponent;
  let fixture: ComponentFixture<UserInvestmentDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UserInvestmentDetailsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UserInvestmentDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
