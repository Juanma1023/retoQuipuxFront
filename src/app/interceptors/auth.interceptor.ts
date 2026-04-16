import { Injectable } from '@angular/core';
import {
  HttpInterceptor,
  HttpRequest,
  HttpHandler,
  HttpEvent,
} from '@angular/common/http';
import { Observable } from 'rxjs';
import { AuthService } from '../services/auth.service';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {
  constructor(private authService: AuthService) {}

  intercept(
    req: HttpRequest<unknown>,
    next: HttpHandler
  ): Observable<HttpEvent<unknown>> {
    const token = this.authService.getToken();

    if (token && this.isProtectedRoute(req)) {
      const cloned = req.clone({
        setHeaders: { Authorization: `Bearer ${token}` },
      });
      return next.handle(cloned);
    }

    return next.handle(req);
  }

  private isProtectedRoute(req: HttpRequest<unknown>): boolean {
    const url = req.url;
    if (url.includes('/auth/login')) return false;
    
    if (req.method === 'GET' && /\/api\/list\/?$/.test(url)) return false;
    
    if (url.includes('nationalize')) return false;
    
    return url.includes('/api/');
  }
}
