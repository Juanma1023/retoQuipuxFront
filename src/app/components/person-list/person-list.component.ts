import { Component, OnInit, AfterViewInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { switchMap } from 'rxjs/operators';
import { PersonService } from '../../services/person.service';
import { AuthService } from '../../services/auth.service';
import { NotificationService } from '../../shared/notification.service';
import { LoadingService } from '../../shared/loading.service';
import { Person } from '../../models/person';

@Component({
  selector: 'app-person-list',
  templateUrl: './person-list.component.html',
  styleUrls: ['./person-list.component.css'],
})
export class PersonListComponent implements OnInit, AfterViewInit {
  displayedColumns = ['id', 'name', 'lastName', 'document', 'actions'];
  dataSource = new MatTableDataSource<Person>([]);
  loading$ = this.loadingService.loading$;

  maskValue(value: string): string {
    if (!value) return '';
    if (value.length <= 2) return '*'.repeat(value.length);
    return value[0] + '*'.repeat(value.length - 2) + value[value.length - 1];
  }

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor(
    private personService: PersonService,
    private authService: AuthService,
    private notificationService: NotificationService,
    private loadingService: LoadingService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadPersons();
  }

  ngAfterViewInit(): void {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  loadPersons(): void {
    this.personService.getAll().subscribe({
      next: (persons) => {
        this.dataSource.data = persons;
      },
    });
  }

  verDetalle(id: number): void {
    this.authService.ensureAuthenticated().subscribe(() => {
      this.router.navigate(['/persons', id]);
    });
  }

  deletePerson(id: number): void {
    if (!confirm('¿Está seguro de que desea eliminar esta persona?')) return;
    this.authService
      .ensureAuthenticated()
      .pipe(switchMap(() => this.personService.delete(id)))
      .subscribe({
        next: () => {
          this.notificationService.success('Persona eliminada exitosamente');
          this.loadPersons();
        },
      });
  }
}
