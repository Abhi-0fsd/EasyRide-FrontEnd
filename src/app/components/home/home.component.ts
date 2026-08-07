import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink, RouterModule } from '@angular/router';

import { VehicleDto } from '../../models/vehicleDto.model';
import { VehicleService } from '../../services/vehicle.service';
import { NavComponent } from '../nav/nav.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    RouterModule,
    NavComponent
  ],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {

  isLoggedIn: boolean = false;
  username: string |null = '';
  name:string=''

  vehicleList: VehicleDto[] = [];

  constructor(
    private vehicleService: VehicleService,
    private router: Router
  ) {}

  ngOnInit(): void {

    this.getAllVehicle();

  }


  // Get All Vehicles
  getAllVehicle(): void {

    this.vehicleService.getAllVehicle().subscribe({

      next: (data: VehicleDto[]) => {

        this.vehicleList = data;

      },

      error: (error) => {

        console.error('Failed to load vehicles', error);

      }

    });

  }

  // Navigate to Booking Page
 bookVehicle(vehicleId: number): void {
  console.log('Vehicle Id:', vehicleId);
  this.router.navigate(['/bookings', vehicleId]);
}

}