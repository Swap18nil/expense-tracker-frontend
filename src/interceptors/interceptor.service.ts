import { HttpErrorResponse, HttpEvent, HttpHandler, HttpRequest } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, Observable, throwError } from 'rxjs';
import { AuthService } from 'src/app/auth/auth.service';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class InterceptorService {

  constructor(private authService: AuthService,
              private router: Router
  ) { }

  intercept(req: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    let newReq = req.clone();
    let url ;
    url = environment.apiUrl + req.url;
      newReq = req.clone({
        url:url,
      });

    newReq = req.clone({
      url:url,
      headers: req.headers.set('Authorization', 'Bearer ' + this.authService.getToken())
    });
    return next.handle(newReq).pipe(
      catchError((error) => {

          if ( error instanceof HttpErrorResponse && error.status === 401 )
          {
            this.router.navigate(['login']) 
          }

          return throwError(error);
      })
  );

  }
}
