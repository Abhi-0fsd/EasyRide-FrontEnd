import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule,RouterModule],
  templateUrl: './MyBooking.component.html',
  styleUrls: ['./MyBooking.component.css']
})
export class MyBookingComponent implements OnInit {

  username:string|null=""


  ngOnInit(): void {
    this.username=localStorage.getItem("username");
    this.getBooking();
  }

  getBooking()
  {
      // this.bookingServive.getMyBookings(this.username).subscribe(
      //   response=:?
      // );
  }



  bookings = [
    {
      id: 101,
      vehicle: 'Toyota Fortuner',
      pickup: '10 Aug 2026',
      dropoff: '12 Aug 2026',
      amount: 3500,
      status: 'Confirmed'
    },
    {
      id: 102,
      vehicle: 'Hyundai i20',
      pickup: '15 Aug 2026',
      dropoff: '16 Aug 2026',
      amount: 1800,
      status: 'Pending'
    },
    {
      id: 103,
      vehicle: 'Honda City',
      pickup: '20 Aug 2026',
      dropoff: '22 Aug 2026',
      amount: 2600,
      status: 'Cancelled'
    }
  ];

}