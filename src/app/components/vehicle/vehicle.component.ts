import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { VehicleDto } from '../../models/vehicleDto.model';
import { CategoryDto } from '../../models/categoryDto.model';

import { VehicleService } from '../../services/vehicle.service';
import { CategoryService } from '../../services/category.service';

@Component({
  selector: 'app-vehicle',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './vehicle.component.html',
  styleUrl: './vehicle.component.css',
})
export class VehicleComponent implements OnInit {

  constructor(
    private vehicleService: VehicleService,
    private categoryService: CategoryService
  ) { }


  @ViewChild('fileInput')
  fileInput!: ElementRef<HTMLInputElement>;

  vehicle: VehicleDto = {

    vehicleName: '',
    brand: '',
    model: '',
    vehicleNumber: '',
    rentPerDay: 0,
    status: '',
    categoryId: 0,
    categoryName: '',
    images: []
  };

  vehicleList: VehicleDto[] = [];
  categoryList: CategoryDto[] = [];

  // Selected files
  selectedImages: File[] = [];

  // Image preview list
  imagePreviews: string[] = [];

  ngOnInit(): void {
    this.getAllVehicle();
    this.getAllCategories();
  }

  // ================= GET ALL CATEGORIES =================

  getAllCategories(): void {

    this.categoryService.getAllCategories().subscribe({

      next: (response) => {
        this.categoryList = response;
      },

      error: (err) => {
        console.error(err);
      }

    });

  }

  // ================= GET ALL VEHICLES =================

  getAllVehicle(): void {

    this.vehicleService.getAllVehicle().subscribe({

      next: (response) => {
        this.vehicleList = response;
      },

      error: (err) => {
        console.error('Error fetching vehicles:', err);
      }

    });

  }

  // ================= ADD VEHICLE =================

  addVehicle(): void {

    const formData = new FormData();

    formData.append(
      'vehicle',
      JSON.stringify(this.vehicle)
    );

    this.selectedImages.forEach(image => {
      formData.append('images', image);
    });

    this.vehicleService.addNewVehicle(formData).subscribe({

      next: (response) => {

        this.vehicleList.push(response);

        alert('Vehicle Added Successfully');

        this.reset();

      },

      error: (err) => {

        console.error(err);

      }

    });

  }

  // ================= EDIT =================

  editVehicle(vehicle: VehicleDto): void {

    this.vehicle = { ...vehicle };

  }

  // ================= UPDATE =================

  updateVehicle(): void {

    this.vehicleService.updateVehicle(this.vehicle).subscribe({

      next: (response) => {

        alert(response.message);

        const index = this.vehicleList.findIndex(
          v => v.vehicleId === this.vehicle.vehicleId
        );

        if (index !== -1) {
          this.vehicleList[index] = { ...this.vehicle };
        }

        this.reset();

      },

      error: (err) => {

        console.error(err);

      }

    });

  }

  // ================= DELETE =================

  deleteVehicle(vehicleId: number): void {

    if (!confirm('Are you sure you want to delete this vehicle?')) {
      return;
    }

    this.vehicleService.deleteVehicle(vehicleId).subscribe({

      next: (response) => {

        alert(response.message);

        this.vehicleList = this.vehicleList.filter(
          vehicle => vehicle.vehicleId !== vehicleId
        );

      },

      error: (err) => {

        console.error(err);

      }

    });

  }

  // ================= RESET =================

  reset(): void {

    this.vehicle = {
      vehicleId: 0,
      vehicleName: '',
      brand: '',
      model: '',
      vehicleNumber: '',
      rentPerDay: 0,
      status: '',
      categoryId: 0,
      categoryName: '',
      images: []
    };

    this.selectedImages = [];
    this.imagePreviews = [];

  }

  // ================= IMAGE SELECT + PREVIEW =================

  onFileSelected(event: any): void {

    this.selectedImages = [];
    this.imagePreviews = [];

    const files = event.target.files;

    if (!files) {
      return;
    }

    for (let i = 0; i < files.length; i++) {

      const file = files[i];

      this.selectedImages.push(file);

      const reader = new FileReader();

      reader.onload = () => {

        this.imagePreviews.push(reader.result as string);

      };

      reader.readAsDataURL(file);

    }

  }

  // ================= REMOVE PREVIEW IMAGE =================

removeImage(index: number): void {

  this.selectedImages.splice(index, 1);
  this.imagePreviews.splice(index, 1);

  // Clear the file input
  this.fileInput.nativeElement.value = '';

  // Rebuild FileList is not possible, so let the user reselect

    // If all images are removed, clear the file input
  if (this.selectedImages.length === 0) {
    this.fileInput.nativeElement.value = '';
  }

}

}