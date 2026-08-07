import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { VehicleService } from '../../services/vehicle.service';
import { VehicleDto } from '../../models/vehicleDto.model';
import { CustomerVehiclesService } from '../../services/customer-vehicles';

@Component({
  selector: 'app-customer-vehicles',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './customer-vehicles.component.html',
  styleUrls: ['./customer-vehicles.component.css']
})
export class CustomerVehiclesComponent implements OnInit {

  vehicles: VehicleDto[] = [];

  constructor(private vehicleService: CustomerVehiclesService) {}

  ngOnInit(): void {
    this.loadVehicles();
  }

  loadVehicles(): void {
    this.vehicleService.getAllVehicles().subscribe({
      next: (data) => {
        console.log(data);
        this.vehicles = data;
      },
      error: (err) => {
        console.error('Error loading vehicles', err);
      }
    });
  }
}