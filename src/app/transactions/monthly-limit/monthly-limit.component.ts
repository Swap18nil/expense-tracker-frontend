import { Component } from '@angular/core';
import { MonthlyLimit } from './monthlyLimit.model'; 
import { Router } from '@angular/router';
import { TransactionsService } from '../transactions.service';
import { AuthService } from 'src/app/auth/auth.service';

@Component({
  selector: 'app-monthly-limit',
  templateUrl: './monthly-limit.component.html',
  styleUrls: ['./monthly-limit.component.scss']
})
export class MonthlyLimitComponent {
  limit: MonthlyLimit = new MonthlyLimit();

  months = [
    { value: 1, name: 'January' }, { value: 2, name: 'February' }, { value: 3, name: 'March' },
    { value: 4, name: 'April' }, { value: 5, name: 'May' }, { value: 6, name: 'June' },
    { value: 7, name: 'July' }, { value: 8, name: 'August' }, { value: 9, name: 'September' },
    { value: 10, name: 'October' }, { value: 11, name: 'November' }, { value: 12, name: 'December' }
  ];
  constructor(
    private transactionServie:TransactionsService,
    private router: Router,
    private auth: AuthService
  ){

  }
  saveLimit() {
    if (this.limit.year && this.limit.month && this.limit.limit != null && this.limit.limit >= 0) {
      this.limit.userId = localStorage.getItem('userId')
    this.transactionServie.addMonthlyLimit(this.limit).subscribe({
      next: (res) => {
        console.log(res)
        this.router.navigate(['dashboard'])
      }
    }) 
    }
  }
}
