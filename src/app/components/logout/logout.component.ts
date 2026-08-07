import { Component } from '@angular/core';

@Component({
  selector: 'app-logout',
  standalone: true,
  imports: [],
  templateUrl: './logout.component.html',
  styleUrl: './logout.component.css'
})
export class LogoutComponent {
  userName = 'Abhirami';


   logout() {
    alert('You have been logged out successfully!');
   
  }
  

  cancel() {
    alert('Logout cancelled!');
    
  }

  }

 



