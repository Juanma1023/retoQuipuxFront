import { Injectable } from '@angular/core';
import {
  HttpInterceptor,
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpErrorResponse,
} from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { NotificationService } from '../shared/notification.service';
import { AuthService } from '../services/auth.service';

@Injectable()
export class HttpErrorInterceptor implements HttpInterceptor {
  constructor(
    private notificationService: NotificationService,
    private authService: AuthService
  ) {}

  intercept(
    req: HttpRequest<unknown>,
    next: HttpHandler
  ): Observable<HttpEvent<unknown>> {
    return next.handle(req).pipe(
      catchError((error: HttpErrorResponse) => {
        if (error.status === 401) {
          if (!req.url.includes('/auth/login')) {
            this.notificationService.error('La sesión expiró. Ingrese sus credenciales nuevamente.');
            this.authService.handleUnauthorized();
          }
          return throwError(() => error);
        }
        let message = 'Ocurrió un error inesperado';
        if (error.status === 404) {
          message = 'Recurso no encontrado (404)';
        } else if (error.status === 400) {
          message = 'Datos de solicitud inválidos (400)';
        } else if (error.status === 0) {
          message = 'No se puede conectar al servidor';
        } else if (error.status >= 500) {
          message = `Error del servidor (${error.status})`;
        }
        this.notificationService.error(message);
        return throwError(() => error);
      })
    );
  }
}
