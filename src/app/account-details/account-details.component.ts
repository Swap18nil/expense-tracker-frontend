import { Component, OnInit } from '@angular/core';
import { AuthService } from '../auth/auth.service';
import { User } from '../auth/user.model';

@Component({
  selector: 'app-account-details',
  templateUrl: './account-details.component.html',
  styleUrls: ['./account-details.component.scss']
})
export class AccountDetailsComponent implements OnInit {
 user:User = new User()
  constructor(private authService: AuthService){
    
  }
  ngOnInit(): void {
    this.user=this.authService.user
  }

}
