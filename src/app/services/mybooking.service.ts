import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface MyBooking {

  bookingId: number;

  bookingStatus: string;

  customerUsername: string;

  deliveryAddress: string;

  endDate: string;

  paymentId: number | null;

  pickupLocation: string;

  startDate: string;

  totalAmount: number;

  vehicleId: number;

  vehicleName: string;
}

@Injectable({
  providedIn: 'root'
})
export class MyBookingService {

  private apiUrl = 'http://localhost:8080/api/booking';

  constructor(
    private http: HttpClient
  ) {}


  getAllBookings(): Observable<MyBooking[]> {

    return this.http.get<MyBooking[]>(this.apiUrl);

  }

  getBookings(username:string): Observable<MyBooking[]> {

    return this.http.get<MyBooking[]>(this.apiUrl+"/my-bookings/"+username);

  }
}