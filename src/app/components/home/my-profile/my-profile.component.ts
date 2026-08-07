import { Component } from '@angular/core';

@Component({
  selector: 'app-my-profile',
  standalone: true,
  templateUrl: './my-profile.component.html',
  styleUrls: ['./my-profile.component.css']
})
export class MyProfileComponent {

  customer = {
    name: 'Abhirami',
    email: 'abhirami@gmail.com',
    phone: '9876543210',
    address: 'Chennai',
    license: 'TN123456789'
  };

}