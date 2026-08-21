import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-admin',
  standalone: true,

  imports: [
    CommonModule,
    RouterModule
  ],

  templateUrl: './admin.component.html',
  styleUrl: './admin.component.css'
})
export class AdminComponent implements OnInit {

  private http = inject(HttpClient);
  private router = inject(Router);

  name = 'Abhirami';

  showNotifications = false;

  notifications: any[] = [];


  // ===============================
  // COMPONENT LOAD
  // ===============================

  ngOnInit(): void {

    this.loadNotifications();

  }


  // ===============================
  // LOAD NOTIFICATIONS
  // ===============================

  loadNotifications(): void {

    this.http
      .get<any[]>(
        'http://localhost:8080/api/notifications/admin'
      )
      .subscribe({

        next: (data) => {

          this.notifications = data;

          console.log(
            'Notifications:',
            this.notifications
          );

        },

        error: (error) => {

          console.error(
            'Notification API Error:',
            error
          );

        }

      });

  }


  // ===============================
  // OPEN / CLOSE NOTIFICATION
  // ===============================

  toggleNotifications(): void {

    this.showNotifications =
      !this.showNotifications;

  }


  // ===============================
  // CLEAR NOTIFICATIONS
  // ===============================

  clearNotifications(): void {

    this.notifications = [];

  }


  // ===============================
  // LOGOUT
  // ===============================

  logout(): void {

    console.log('Logout clicked');

    localStorage.removeItem('token');

    this.router.navigate(['/login']);

  }

}