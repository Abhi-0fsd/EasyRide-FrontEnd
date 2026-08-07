import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
// import { OrderDto } from '../../models/orderDto.model'; // Uncomment if you have this model

@Component({
  selector: 'app-orders',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './orders.component.html',
  styleUrls: ['./orders.component.css']
})
export class OrderComponent {

  orders = [

    {
      orderId: 101,
      customer: "Abhirami",
      vehicle: "Honda City",
      pickupDate: "2026-07-10",
      returnDate: "2026-07-12",
      totalAmount: 3000,
      status: "CONFIRMED"
    },

    {
      orderId: 102,
      customer: "Rahul",
      vehicle: "Royal Enfield",
      pickupDate: "2026-07-11",
      returnDate: "2026-07-13",
      totalAmount: 1800,
      status: "PENDING"
    },

    {
      orderId: 103,
      customer: "Priya",
      vehicle: "Swift Dzire",
      pickupDate: "2026-07-15",
      returnDate: "2026-07-18",
      totalAmount: 4500,
      status: "CANCELLED"
    }

  ];

  order = {
    orderId: 0,
    customer: '',
    vehicle: '',
    pickupDate: '',
    returnDate: '',
    totalAmount: 0,
    status: 'PENDING'
  };

  addOrder() {
    this.orders.push({ ...this.order });

    this.order = {
      orderId: 0,
      customer: '',
      vehicle: '',
      pickupDate: '',
      returnDate: '',
      totalAmount: 0,
      status: 'PENDING'
    };
  }

  editOrder(order: any) {
    this.order = { ...order };
  }

  updateOrder() {
    console.log('Order Updated');
  }

  deleteOrder(id: number) {
    this.orders = this.orders.filter(o => o.orderId !== id);
  }

}