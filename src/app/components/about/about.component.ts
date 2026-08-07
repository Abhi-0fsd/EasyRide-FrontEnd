import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about.html',
  styleUrl: './about.css'
})
export class AboutComponent {

  title = 'Welcome to EasyRide';

  description = `EasyRide is an online vehicle rental platform that offers
  cars and bikes for rent at affordable prices. We provide a secure booking
  system, easy online payments, and 24/7 customer support.`;

  stats = [
    { value: '500+', label: 'Vehicles Available' },
    { value: '10K+', label: 'Happy Customers' },
    { value: '24/7', label: 'Customer Support' }
  ];

}