import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { MyBooking, MyBookingService } from '../../services/mybooking.service';
// import { OrderDto } from '../../models/orderDto.model'; // Uncomment if you have this model

@Component({
  selector: 'app-orders',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './orders.component.html',
  styleUrls: ['./orders.component.css']
})
export class OrderComponent implements OnInit {
cancelBooking(arg0: number) {
throw new Error('Method not implemented.');
}
addOrder() {
throw new Error('Method not implemented.');
}
approveBooking(arg0: number) {
throw new Error('Method not implemented.');
}
  
   constructor(private mybookingService: MyBookingService) {}
  
   bookings: MyBooking[] = [];
   newBooking:MyBooking= {

  bookingId: 0,

  bookingStatus: 'PENDING',

  customerUsername: '',

  deliveryAddress: '',

  endDate: '',

  paymentId: null,

  pickupLocation: '',

  startDate: '',

  totalAmount: 0,

  vehicleId: 0,

  vehicleName: ''

};
  ngOnInit(): void {
   
    this.getCustomerBooking()
  }


  getCustomerBooking() {
    this.mybookingService.getAllBookings().subscribe({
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