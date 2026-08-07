import { Component } from '@angular/core';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [],
  templateUrl: './settings.component.html',
  styleUrl: './settings.component.css'
})
export class SettingsComponent {
  
  settings = {
    siteName: 'Vehicle Rental System',
    adminEmail: 'admin@vehiclerental.com',
    phone: '+91 9876543210',
    currency: 'INR',
    notifications: true,
    maintenanceMode: false
  };

  saveSettings() {
    alert('Settings Saved Successfully!');
  }

}
