import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { notificationdto } from '../models/notificationdto.model';
@Injectable({
  providedIn: 'root'
})
export class NotificationService {

  private apiUrl = 'http://localhost:8080/api/notifications';

  constructor(private http: HttpClient) { }

  getNotifications(): Observable<notificationdto[]> {
    return this.http.get<notificationdto[]>(this.apiUrl);
  }

}