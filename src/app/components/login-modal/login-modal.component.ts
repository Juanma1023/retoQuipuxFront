import { Component } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login-modal',
  templateUrl: './login-modal.component.html',
  styleUrls: ['./login-modal.component.css'],
})
export class LoginModalComponent {
  username = '';
  password = '';
  loading = false;
  errorMessage = '';

  constructor(
    private authService: AuthService,
    private dialogRef: MatDialogRef<LoginModalComponent>
  ) {}

  onValidar(): void {
    this.loading = true;
    this.errorMessage = '';
    this.authService.login(this.username, this.password).subscribe({
      next: () => this.dialogRef.close(true),
      error: () => {
        this.loading = false;
        this.errorMessage = 'Credenciales inválidas. Intente nuevamente.';
      },
    });
  }

  onCancel(): void {
    this.dialogRef.close(false);
  }
}
