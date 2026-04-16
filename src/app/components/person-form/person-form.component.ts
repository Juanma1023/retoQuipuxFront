import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { switchMap } from 'rxjs/operators';
import { PersonService } from '../../services/person.service';
import { AuthService } from '../../services/auth.service';
import { NotificationService } from '../../shared/notification.service';

@Component({
  selector: 'app-person-form',
  templateUrl: './person-form.component.html',
  styleUrls: ['./person-form.component.css'],
})
export class PersonFormComponent {
  loading = false;
  personForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private personService: PersonService,
    private authService: AuthService,
    private notificationService: NotificationService,
    private router: Router
  ) {
    this.personForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(100)]],
      lastName: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(100)]],
      document: ['', [Validators.required, Validators.pattern('^[0-9]{1,20}$')]],
    });
  }

  getError(field: string, error: string): boolean {
    const ctrl = this.personForm.get(field);
    return !!(ctrl?.touched && ctrl?.hasError(error));
  }

  onSubmit(): void {
    if (this.personForm.invalid) {
      this.personForm.markAllAsTouched();
      return;
    }
    this.authService
      .ensureAuthenticated()
      .pipe(
        switchMap(() => {
          this.loading = true;
          return this.personService.create(this.personForm.value);
        })
      )
      .subscribe({
        next: () => {
          this.notificationService.success('Persona creada exitosamente');
          this.router.navigate(['/persons']);
        },
        error: () => {
          this.loading = false;
        },
        complete: () => {
          this.loading = false;
        },
      });
  }
}
