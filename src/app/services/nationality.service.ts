import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { NationalityResponse } from '../models/nationality-response';
import { NationalizeResponse } from '../models/nationalize-response';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class NationalityService {
  private baseUrl = environment.apiUrl;
  private nationalizeUrl = environment.nationalizeUrl;

  constructor(private http: HttpClient) {}

  findNationality(name: string): Observable<NationalityResponse> {
    return this.http.get<NationalityResponse>(
      `${this.baseUrl}/findNacionalityByPerson/${encodeURIComponent(name)}`
    );
  }

  getRawNationalize(name: string): Observable<NationalizeResponse> {
    return this.http.get<NationalizeResponse>(
      `${this.nationalizeUrl}/?name=${encodeURIComponent(name)}`
    );
  }
}
