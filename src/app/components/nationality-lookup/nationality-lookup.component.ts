import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { NationalityService } from '../../services/nationality.service';
import { NationalityResponse } from '../../models/nationality-response';
import { NationalizeResponse } from '../../models/nationalize-response';

@Component({
  selector: 'app-nationality-lookup',
  templateUrl: './nationality-lookup.component.html',
  styleUrls: ['./nationality-lookup.component.css'],
})
export class NationalityLookupComponent {
  lookupForm: FormGroup;
  result: NationalityResponse | null = null;
  rawNationalizeJson: string | null = null;
  error: string | null = null;
  rawErrorJson: string | null = null;
  searching = false;

  constructor(
    private fb: FormBuilder,
    private nationalityService: NationalityService
  ) {
    this.lookupForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
    });
  }

  onSearch(): void {
    if (this.lookupForm.invalid) {
      this.lookupForm.markAllAsTouched();
      return;
    }
    const name = (this.lookupForm.get('name')?.value || '').trim();
    this.result = null;
    this.rawNationalizeJson = null;
    this.error = null;
    this.rawErrorJson = null;

    let pending = 2;
    const done = () => {
      pending--;
      if (pending === 0) {
        this.searching = false;
      }
    };

    this.searching = true;

    this.nationalityService.findNationality(name).subscribe({
      next: (nationality) => {
        this.result = nationality;
        done();
      },
      error: (err) => {
        this.error = 'Error al obtener la nacionalidad';
        if (err?.error) {
          this.rawErrorJson = JSON.stringify(err.error, null, 2);
        }
        done();
      },
    });

    this.nationalityService.getRawNationalize(name).subscribe({
      next: (raw: NationalizeResponse) => {
        const prettyJson = JSON.stringify(raw, null, 2);
        this.rawNationalizeJson = prettyJson;
        console.log('nationalize.io raw response:', raw);
        done();
      },
      error: () => {
        done();
      },
    });
  }
}
