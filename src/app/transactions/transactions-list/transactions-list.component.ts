import { Component, OnInit } from '@angular/core';
import { Transaction } from '../transaction.model';
import { TransactionsService } from '../transactions.service';
import { AuthService } from 'src/app/auth/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-transactions-list',
  templateUrl: './transactions-list.component.html',
  styleUrls: ['./transactions-list.component.scss']
})
export class TransactionsListComponent implements OnInit{

transactions:Array<Transaction>=[]

constructor(
  private transactionServie: TransactionsService,
  private router: Router
){

}
ngOnInit(): void {
  this.getTransactions()

  }
  editTransaction(transaction:Transaction):void{
    this.router.navigate(['home/transactions/add', transaction._id]);
  }
  deleteTransaction(transaction:Transaction): void{
      this.transactionServie.deleteTransaction(transaction).subscribe((data)=>{
        this.getTransactions() 
    }) 
  }
  getTransactions():void{
          this.transactionServie.getTransactions(localStorage.getItem('userId')).subscribe((data)=>{
        this.transactions = data
    })  
  }
}

