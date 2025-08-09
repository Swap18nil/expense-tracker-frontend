import { Component } from '@angular/core';
import { AuthService } from '../auth.service'
import {User} from '../user.model'
import { Route, Router } from '@angular/router';
@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {
  username = '';
  password = '';
  error = '';
  success = '';
  user:User = new User()
  constructor(private authService: AuthService,
              private router: Router
  ) {}

  login() {
    this.error = '';
    this.success = '';
    this.authService.login(this.user).subscribe({
      next: (res) => {
        this.success = 'Login successful!';
        this.router.navigate(['home/dashboard']);
        this.authService.user = res.user
        this.authService.storeUserId(res.user.userId)
        this.authService.storeToken(res.token)
        this.username = '';
        this.password = '';
      },
      error: err => {
        this.error = err.error?.message || 'Login failed. Please try again.';
      }
    });
  }
}
