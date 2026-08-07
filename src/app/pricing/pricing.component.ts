import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-pricing',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './pricing.html',
  styleUrl: './pricing.css'
})
export class PricingComponent {

  plans = [
    {
      title: 'Bike',
      price: '₹499',
      duration: '/day',
      features: [
        'Free Helmet',
        'Unlimited Kilometers',
        '24/7 Support',
        'Basic Insurance'
      ]
    },
    {
      title: 'Car',
      price: '₹1499',
      duration: '/day',
      features: [
        'AC Vehicle',
        'Unlimited Kilometers',
        'Full Insurance',
        'Roadside Assistance'
      ]
    },
    {
      title: 'Luxury Car',
      price: '₹3999',
      duration: '/day',
      features: [
        'Premium Vehicle',
        'Luxury Interior',
        'Full Insurance',
        '24/7 VIP Support'
      ]
    }
  ];

}