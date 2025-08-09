import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AddTransactionComponent } from '../transactions/add-transaction/add-transaction.component';
import { MonthlyLimitComponent } from '../transactions/monthly-limit/monthly-limit.component';
import { TransactionsListComponent } from '../transactions/transactions-list/transactions-list.component';
import { DashboardComponent } from '../dashboard/dashboard.component';
import { AccountDetailsComponent } from '../account-details/account-details.component';

const routes: Routes = [
  {path: 'dashboard',component:DashboardComponent},
  { path: 'transactions', 
      children: [{
        path: 'add', component:AddTransactionComponent
      },
      {
        path: '', component:TransactionsListComponent
      },
      {
        path:'limits',component:MonthlyLimitComponent
      },
      {
        path: 'add/:id',  // Edit mode (with ID)
        component: AddTransactionComponent
      }
      ]
  },
  {path: 'account',component:AccountDetailsComponent},
  {path:'', redirectTo: 'dashboard', pathMatch: 'full'}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class HomeRoutingModule { }
