import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { DashboardDto } from '../models/dashboard.model';

@Injectable({
  providedIn: 'root'
})
export class DashboardService {

  constructor(private http: HttpClient) { }

   apiUrl = "http://localhost:8080/api/dashboard";

  getSummary(): Observable<DashboardDto> {
    return this.http.get<DashboardDto>(this.apiUrl);
  }


}