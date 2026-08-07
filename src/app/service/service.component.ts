import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './service.html',
  styleUrl: './service.css'
})
export class ServicesComponent {

  services = [
    {
      icon: '🚗',
      title: 'Car Rental',
      description: 'Rent well-maintained cars for daily, weekly, or monthly trips at affordable prices.'
    },
    {
      icon: '🏍️',
      title: 'Bike Rental',
      description: 'Choose from a wide range of bikes for city rides, touring, and weekend adventures.'
    },
    {
      icon: '🛡️',
      title: 'Safe & Secure',
      description: 'All vehicles are insured, sanitized, and regularly serviced for your safety.'
    },
    {
      icon: '💳',
      title: 'Online Booking',
      description: 'Book your vehicle online in just a few clicks with secure payment options.'
    },
    {
      icon: '📍',
      title: 'GPS Tracking',
      description: 'Enjoy hassle-free travel with GPS-enabled vehicles for easy navigation.'
    },
    {
      icon: '📞',
      title: '24/7 Support',
      description: 'Our customer support team is available anytime to help with your rental needs.'
    }
  ];

}