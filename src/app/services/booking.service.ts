import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { BookingDTO } from '../models/BookingDto.model';

@Injectable({
  providedIn: 'root'
})
export class BookingService {

  private apiUrl = 'http://localhost:8080/api/booking';

  constructor(private http: HttpClient) {}

  addBooking(booking: BookingDTO): Observable<BookingDTO> {

    return this.http.post<BookingDTO>(
      this.apiUrl,
      booking
    );

  }

  getMyBookings(username: string): Observable<BookingDTO[]> {

    return this.http.get<BookingDTO[]>(
      `${this.apiUrl}/my-bookings/${username}`
    );

  }

  getAllBookings(): Observable<BookingDTO[]> {

    return this.http.get<BookingDTO[]>(
      this.apiUrl
    );

  }

}