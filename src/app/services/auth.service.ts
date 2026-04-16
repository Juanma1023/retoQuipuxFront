import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { MatDialog } from '@angular/material/dialog';
import { MatDialogRef } from '@angular/material/dialog';
import { Observable, of, EMPTY, tap, switchMap } from 'rxjs';
import { environment } from '../../environments/environment';
import { LoginModalComponent } from '../components/login-modal/login-modal.component';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly tokenStorageKey = 'auth_token';
  private token: string | null = null;
  private loginDialogRef: MatDialogRef<LoginModalComponent, boolean> | null = null;

  constructor(private http: HttpClient, private dialog: MatDialog) {
    this.token = localStorage.getItem(this.tokenStorageKey);
  }

  login(username: string, password: string): Observable<{ token: string }> {
    return this.http
      .post<{ token: string }>(`${environment.apiUrl}/auth/login`, { username, password })
      .pipe(tap((res) => this.setToken(res.token)));
  }

  getToken(): string | null {
    if (this.token && this.isTokenExpired(this.token)) {
      this.logout();
      return null;
    }
    return this.token;
  }

  isAuthenticated(): boolean {
    return !!this.getToken();
  }

  logout(): void {
    this.token = null;
    localStorage.removeItem(this.tokenStorageKey);
  }

  promptLogin(): Observable<boolean> {
    return this.openLoginDialog();
  }

  handleUnauthorized(): void {
    this.logout();
    this.openLoginDialog().subscribe();
  }


  ensureAuthenticated(): Observable<boolean> {
    if (this.isAuthenticated()) {
      return of(true);
    }
    return this.openLoginDialog();
  }

  private setToken(token: string): void {
    this.token = token;
    localStorage.setItem(this.tokenStorageKey, token);
  }

  private openLoginDialog(): Observable<boolean> {
    if (this.loginDialogRef) {
      return this.loginDialogRef.afterClosed().pipe(
        switchMap((ok) => (ok ? of(true) : EMPTY))
      );
    }

    this.loginDialogRef = this.dialog.open(LoginModalComponent, {
      width: '420px',
      disableClose: true,
    });

    return this.loginDialogRef
      .afterClosed()
      .pipe(
        tap(() => {
          this.loginDialogRef = null;
        }),
        switchMap((ok) => (ok ? of(true) : EMPTY))
      );
  }

  private isTokenExpired(token: string): boolean {
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      if (!payload?.exp) {
        return false;
      }
      return Date.now() >= payload.exp * 1000;
    } catch {
      return true;
    }
  }
}
