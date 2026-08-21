import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

import { NotificationService } from '../../../services/notification.service';
import { NotificationDto } from '../../../models/notificationdto.model';
import { OrderService } from '../../../services/order.service';

@Component({
  selector: 'app-notification',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './notification.component.html',
  styleUrl: './notification.component.css'
})
export class NotificationComponent implements OnInit {

  // Notification list
  notifications: NotificationDto[] = [];

  // Pending order count
  newOrderCount: number = 0;


  constructor(
    private notificationService: NotificationService,
    private orderService: OrderService
  ) {}


  ngOnInit(): void {

    // Load notifications
    this.loadNotifications();

    // Load pending orders
    this.loadPendingOrders();

  }


  // =====================================
  // LOAD NOTIFICATIONS
  // =====================================

  loadNotifications(): void {

    this.notificationService.getNotifications().subscribe({

      next: (data) => {

        this.notifications = data;

      },

      error: (error) => {

        console.error(
          'Notification loading error:',
          error
        );

      }

    });

  }


  // =====================================
  // LOAD PENDING ORDERS
  // =====================================

  loadPendingOrders(): void {

    this.orderService.getOrders().subscribe({

      next: (data: any[]) => {

        console.log(
          'Orders:',
          data
        );


        // Count PENDING orders
        this.newOrderCount = data.filter(

          order =>
            order.status?.toUpperCase() === 'PENDING'

        ).length;


        console.log(
          'New order count:',
          this.newOrderCount
        );

      },

      error: (error) => {

        console.error(
          'Order loading error:',
          error
        );

      }

    });

  }

}