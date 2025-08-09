import { Component, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from './auth/auth.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit{
  title = 'expense-tracker';
   isLoggedIn = false
  
   constructor( public router: Router,
              private authService: AuthService
    ){}
  ngOnInit(): void {
   this.authService.token$.subscribe(token => {
      this.isLoggedIn = !!token;
    });
  }

  
  navigateTo(path: string) {
    this.router.navigate([path]);
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/auth/login']);
  }
}
