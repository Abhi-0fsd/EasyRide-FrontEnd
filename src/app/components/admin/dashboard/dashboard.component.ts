import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

import { DashboardDto } from '../../../models/dashboard.model';
import { BookingDTO } from '../../../models/BookingDto.model';

import { DashboardService } from '../../../services/dashboard.service';
import { BookingService } from '../../../services/booking.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,

  imports: [
    CommonModule,
    RouterLink
  ],

  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent implements OnInit {

  constructor(
    private dashboardService: DashboardService,
    private bookingService: BookingService
  ) {}

  dashboardData: DashboardDto = {
    totalSales: 0,
    totalCustomer: 0,
    totalOrders: 0,
    totalProduct: 0
  };

  orders: BookingDTO[] = [];

  recentOrders: BookingDTO[] = [];

  ngOnInit(): void {
    this.loadData();
    this.loadOrders();
  }

  loadData(): void {

    this.dashboardService.getSummary().subscribe({

      next: (data: DashboardDto) => {
        console.log('Dashboard:', data);
        this.dashboardData = data;
      },

      error: (error) => {
        console.error('Dashboard Error:', error);
      }

    });

  }

loadOrders(): void {

  this.bookingService.getAllBookings().subscribe({

    next: (data: BookingDTO[]) => {

      console.log('BOOKINGS FROM BACKEND:', data);

      this.orders = data;

      this.recentOrders = data.slice(0, 5);

    },

    error: (error) => {

      console.error('BOOKING ERROR:', error);

    }

  });

}

}