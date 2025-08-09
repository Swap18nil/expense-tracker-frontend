import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Transaction } from './transaction.model';
import { MonthlyLimit } from './monthly-limit/monthlyLimit.model';

@Injectable({
  providedIn: 'root'
})
export class TransactionsService {

  constructor(
    private _httpClient: HttpClient,
  ) { }

  AddTransaction(transaction: Transaction): Observable<any> {
    return this._httpClient.post('api/transaction/add', transaction);
  }

  UpdateTransaction(transaction: Transaction): Observable<any> {
        let params = new HttpParams()
    if(transaction._id){
    params.set("transactionId",transaction._id)
    }
    return this._httpClient.put(`api/transaction/edit/${transaction._id}`, transaction);
  }

  deleteTransaction(transaction:Transaction): Observable<any> {
    let params = new HttpParams()
    if(transaction._id){
    params.set("transactionId",transaction._id)
    }
    return this._httpClient.delete(`api/transaction/delete/${transaction._id}`);
  }

  getTransactionById(transactionId:string | null): Observable<any> {
      return this._httpClient.get(`api/transaction/get/${transactionId}`);
  }

  getTransactions(userId:string | null): Observable<any> {
    let params = new HttpParams()
    if(userId){
 
      params.set("userId",userId)
    }
    return this._httpClient.get('api/transaction/get',{params} );
  }

   addMonthlyLimit(limit?:MonthlyLimit): Observable<any> {

    return this._httpClient.post('api/monthlyLimit/add',limit );
  }

  getMonthlyLimit(userId:string | null,year:number,month:number): Observable<any> {
    let params = new HttpParams()
    if(userId){
    params= params.set('userId',userId)
    params = params.set('month',month)
    params= params.set('year',year)
    }
    return this._httpClient.get('api/monthlyLimit/get',{params} );
  }
}
