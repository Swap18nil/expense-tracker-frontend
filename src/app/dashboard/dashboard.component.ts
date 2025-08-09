import { Component } from '@angular/core';
import { Router } from '@angular/router';
import {
  ChartConfiguration,
  ChartOptions,
  ChartType
} from 'chart.js';
import { TransactionsService } from '../transactions/transactions.service';
import { Transaction } from '../transactions/transaction.model';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent {
    barChartLabels: string[] = ['January', 'February', 'March', 'April'];
 barChartType: ChartType = 'bar';
  barChartData: ChartConfiguration<'bar'>['data']['datasets'] = [
    {
      data: [1200, 1500, 900, 1300],
      label: 'Expenses',
      backgroundColor: '#1976d2'
    }
  ];
  barChartOptions: ChartConfiguration<'bar'>['options'] = {
    responsive: true,
    plugins: {
      legend: { display: true }
    }
  };
 monthlyExpenses = [
    { month: 'January' },
    { month: 'February' },
    { month: 'March'},
    { month: 'April' },
    { month: 'May'},
    { month: 'June' },
    { month: 'July'},
    { month: 'August'},
    {month: 'September'},
    {month: 'October'},
    {month: 'November'},
    {month: 'December'},
  ];
  monthlyData: any=[]


  allTransactions: Transaction[] = [];

  lastMonthTransactions: Transaction[] = [];



  constructor(private router: Router,
              private trasactionService: TransactionsService
  ) {
    
  }
ngOnInit(): void {
    this.trasactionService.getTransactions(localStorage.getItem('userId')).subscribe((data)=>{
      this.allTransactions = data
         this.filterLast10CurrentMonthTransactions();
         this.monthlyData= this.getMonthlyExpensesCurrentYear()
         this.prepareChartData();
    })
    const now = new Date();
    const currMonth = now.getMonth();
    const currYear = now.getFullYear();
    this.trasactionService.getMonthlyLimit(localStorage.getItem('userId'),currYear,currMonth+1).subscribe((data)=>{
      this.allTransactions = data
         this.filterLast10CurrentMonthTransactions();
         this.monthlyData= this.getMonthlyExpensesCurrentYear()
         this.prepareChartData();
    })
  }

  private prepareChartData() {
    this.barChartLabels = this.monthlyExpenses.map(m => m.month);
    this.barChartData = [
      {
        data: this.monthlyData,
        label: 'Expenses',
        backgroundColor: '#1976d2', 
      },
    ];
  }
  private filterLast10CurrentMonthTransactions() {
    const now = new Date();
    const currMonth = now.getMonth();
    const currYear = now.getFullYear();

    this.lastMonthTransactions = this.allTransactions
      .filter(tx => {
        const txDate = new Date(tx.date);
        return txDate.getMonth() === currMonth && txDate.getFullYear() === currYear;
      })
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
      .slice(0, 10);
  }



  getMonthlyExpensesCurrentYear(): number[] {
  const now = new Date();
  const year = now.getFullYear();

  const monthlyTotals = new Array(12).fill(0);

  this.allTransactions.forEach(tx => {
    if (tx.type !== 'expense') return;

    const txDate = typeof tx.date === 'string' ? new Date(tx.date) : tx.date;

    if (txDate.getFullYear() === year) {
      const monthIndex = txDate.getMonth(); 
      monthlyTotals[monthIndex] += tx.amount;
    }
  });

    return monthlyTotals;
  }

}
