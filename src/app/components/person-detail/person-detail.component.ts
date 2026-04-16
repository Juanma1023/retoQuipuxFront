import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { switchMap } from 'rxjs/operators';
import { PersonService } from '../../services/person.service';
import { AuthService } from '../../services/auth.service';
import { Person } from '../../models/person';

@Component({
  selector: 'app-person-detail',
  templateUrl: './person-detail.component.html',
  styleUrls: ['./person-detail.component.css'],
})
export class PersonDetailComponent implements OnInit {
  person: Person | null = null;
  notFound = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private personService: PersonService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (!id || isNaN(id)) {
      this.router.navigate(['/persons']);
      return;
    }
    this.authService
      .ensureAuthenticated()
      .pipe(switchMap(() => this.personService.getById(id)))
      .subscribe({
        next: (person) => {
          this.person = person;
        },
        error: (err) => {
          if (err.status === 404) {
            this.notFound = true;
          }
        },
      });
  }
}
