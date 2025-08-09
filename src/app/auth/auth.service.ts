import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { User } from './user.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  user:User = new User() 

  private tokenSubject = new BehaviorSubject<string | null>(this.getToken());
  token$ = this.tokenSubject.asObservable();
  constructor(
    private _httpClient: HttpClient,
  ) { }


  register(user: User): Observable<any> {
    return this._httpClient.post('api/auth/register', user);
  }

  login(user: User): Observable<any> {
    return this._httpClient.post('api/auth/login', user);
  }


  storeToken(token: string) {
    localStorage.setItem('authToken', token);
    this.tokenSubject.next(token)
  }

  getToken(): string | null {
    return localStorage.getItem('authToken');
  }

  storeUserId(userId: string):void{
    localStorage.setItem('userId',userId)
  }

  getUserId():string | null{
    return localStorage.getItem('userId');
  }

  
  logout() {
    localStorage.removeItem('authToken');
    this.tokenSubject.next(null);
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem('authToken');
  }
}
