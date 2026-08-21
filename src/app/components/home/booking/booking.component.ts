import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NavComponent } from '../../nav/nav.component';

import { VehicleDto } from '../../../models/vehicleDto.model';
import { BookingDTO } from '../../../models/BookingDto.model';

import { VehicleService } from '../../../services/vehicle.service';
import { BookingService } from '../../../services/booking.service';

@Component({
  selector: 'app-booking',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    NavComponent
  ],
  templateUrl: './booking.component.html',
  styleUrl: './booking.component.css'
})
export class BookingComponent implements OnInit {

  vehicleId!: number;

  vehicle: VehicleDto | null = null;

  username: string = '';

  totalDays: number = 1;

  booking: BookingDTO = {
    pickupLocation: '',
    startDate: '',
    endDate: '',
    totalAmount: 0,
    bookingStatus: 'PENDING',
    customerUsername: '',
    vehicleId: 0,
    deliveryAddress: ''
  };

  constructor(
    private route: ActivatedRoute,
    private vehicleService: VehicleService,
    private bookingService: BookingService,
    private router: Router
  ) { }

  ngOnInit(): void {

    this.username = localStorage.getItem('username') || '';

    this.route.paramMap.subscribe(params => {

      this.vehicleId = Number(params.get('vehicleId'));

      this.loadVehicle();

    });

  }

  loadVehicle(): void {

    this.vehicleService.getVehicleById(this.vehicleId).subscribe({

      next: (response: any) => {

        this.vehicle = response.data as VehicleDto;

        // Default amount for one day
        if (this.vehicle) {
          this.booking.totalAmount = this.vehicle.rentPerDay;
        }

      },

      error: (err) => {
        console.error(err);
      }

    });

  }

  calculateTotalAmount(): void {

    if (!this.vehicle) {
      return;
    }

    if (this.booking.startDate && this.booking.endDate) {

      const start = new Date(this.booking.startDate);
      const end = new Date(this.booking.endDate);

      const difference =
        end.getTime() - start.getTime();

      this.totalDays =
        Math.ceil(difference / (1000 * 60 * 60 * 24));

      if (this.totalDays <= 0) {
        this.totalDays = 1;
      }

      this.booking.totalAmount =
        this.totalDays * this.vehicle.rentPerDay;

    } else {

      this.totalDays = 1;
      this.booking.totalAmount = this.vehicle.rentPerDay;

    }

  }

  addBooking(): void {

    this.calculateTotalAmount();

    this.booking.vehicleId = this.vehicleId;
    this.booking.customerUsername = this.username;

    this.bookingService.addBooking(this.booking).subscribe({

      next: (response: any) => {

        alert("Booking Successful");

        this.router.navigate(['/my-bookings']);
      },

      error: (err:any) => {

        console.error(err);

        alert("Booking Failed");

      }

    });

  }

}