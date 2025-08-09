import { Component } from '@angular/core';
import { AuthService } from '../auth.service';
import { User } from '../user.model';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.scss']
})
export class RegisterComponent {
  username = '';
  password = '';
  error = '';
  success = '';
  user:User = new User()
  constructor(private authService: AuthService) {}

  register() {
    this.error = '';
    this.success = '';
    this.authService.register(this.user).subscribe({
      next: () => {
        this.success = 'Registration successful! You can now login.';
        this.username = '';
        this.password = '';
      },
      error: err => {
        this.error = err.error?.message || 'Registration failed. Please try again.';
      }
    });
  }
}
