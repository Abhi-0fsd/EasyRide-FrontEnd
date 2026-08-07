import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { CustomerDto } from '../../models/customerDto.model';
import { CustomerService } from '../../services/customer.service';

@Component({
  selector: 'app-customers',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './customers.component.html',
  styleUrls: ['./customers.component.css']
})
export class CustomersComponent implements OnInit {

  customer: CustomerDto = {
    customerId: null,
    name: '',
    phone:'',
    email:'',
    address: '',
    drivingLicenseNo: ''
  };

  customerList: CustomerDto[] = [];

  constructor(private customerService: CustomerService) {}

  ngOnInit(): void {
    this.getAllCustomers();
  }

  getAllCustomers(): void {
    this.customerService.getAllCustomers().subscribe({
      next: (response: CustomerDto[]) => {
        this.customerList = response;
      },
      error: (err) => console.error(err)
    });
  }

  addCustomer() {
  this.customerService.addCustomer(this.customer).subscribe({
    next: (response) => {
      this.customerList.push(response);
      this.reset();
    },
    error: (err) => console.error(err)
  });
}

  editCustomer(customer: CustomerDto): void {
    this.customer = { ...customer };
  }

  updateCustomer(): void {

    if (this.customer.customerId == null) {
      return;
    }

    this.customerService.updateCustomer(this.customer).subscribe({

      next: (response: CustomerDto) => {

        const index = this.customerList.findIndex(
          c => c.customerId === response.customerId
        );

        if (index !== -1) {
          this.customerList[index] = response;
        }

        this.reset();

      },
      error: (err) => console.error(err)

    });

  }

  deleteCustomer(id: number | undefined): void {

    if (id == null) {
      return;
    }

    if (!confirm('Delete this customer?')) {
      return;
    }

    this.customerService.deleteCustomer(id).subscribe({

      next: () => {
        this.customerList = this.customerList.filter(
          c => c.customerId !== id
        );
      },

      error: (err) => console.error(err)

    });

  }

  reset(): void {
    this.customer = {
      customerId: null,
      name: '',
      phone: '',
      email:'',
      address: '',
      drivingLicenseNo: ''
    };
  }

}