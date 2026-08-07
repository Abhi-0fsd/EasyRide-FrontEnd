import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { BookingDTO } from '../models/BookingDto.model';

@Injectable({
  providedIn: 'root'
})
export class BookingService {

   constructor(private http: HttpClient) { }
 
   apiUrl = "http://localhost:8080/api/booking";


   public addBooking(booking:BookingDTO):Observable<BookingDTO>
   {
      return this.http.post<BookingDTO>(this.apiUrl ,booking);
   }

   getMyBookings(username: string) {
  return this.http.get<BookingDTO[]>(
    "http://localhost:8080/api/booking/my-bookings/" + username
  );
}

}
