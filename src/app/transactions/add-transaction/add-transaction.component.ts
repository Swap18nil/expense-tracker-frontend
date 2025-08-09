import { Component, OnInit } from '@angular/core';
import { Transaction, TransactionType } from '../transaction.model'; // adjust path as needed
import { TransactionsService } from '../transactions.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-transaction',
  templateUrl: './add-transaction.component.html',
  styleUrls: ['./add-transaction.component.scss']
})
export class AddTransactionComponent implements OnInit{
transactionId:string =''
submitButton :string ='Add Expense'
  
  transaction: Transaction = new Transaction({
    date: new Date(),
    currency: 'EUR',
  });
  constructor(
    private transactionServie:TransactionsService,
    private router: Router,
    private route: ActivatedRoute
  ){

  }
  ngOnInit(): void {
    this.transactionId = this.route.snapshot.paramMap.get('id') || '';
    if(this.transactionId){
      this.submitButton = "Update Expense"
      this.transactionServie.getTransactionById(this.transactionId).subscribe({
        next: (res) => {
          this.transaction = res
        }
      }) 
    }
  }

  
  types: TransactionType[] = ['expense', 'income'];

  saveTransaction() {
    if (this.transactionId){
      this.transactionServie.UpdateTransaction(this.transaction).subscribe({
        next: (res) => {
          this.router.navigate(['home/transactions'])
        }
      })  
    }
    else{
      this.transactionServie.AddTransaction(this.transaction).subscribe({
        next: (res) => {
          this.router.navigate(['home/dashboard'])
        }
      })  
    }
  }
}
