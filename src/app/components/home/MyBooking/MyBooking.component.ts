import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';

import {
  MyBookingService,
  MyBooking
} from '../../../services/mybooking.service';
import { NavComponent } from '../../nav/nav.component';

@Component({
  selector: 'app-my-bookings',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
     NavComponent
  ],
  templateUrl: './MyBooking.component.html',
  styleUrls: ['./MyBooking.component.css']
})
export class MyBookingsComponent implements OnInit {

  bookings: MyBooking[] = [];
  username:string|null="";

  constructor(private mybookingService: MyBookingService) {}

  ngOnInit(): void {
    this.username=localStorage.getItem("username");
    this.mybookingService.getBookings(this.username!).subscribe({
      next: (data: MyBooking[]) => {
        console.log('Bookings:', data);
        this.bookings = data;
      },

      error: (error: any) => {
        console.error('Error loading bookings:', error);
      }
    });

  }
}