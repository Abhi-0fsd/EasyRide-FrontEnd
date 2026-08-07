import { Component, OnInit } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { DashboardDto } from '../../models/dashboard.model';
import { DashboardService } from '../../services/dashboard.service';


@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [RouterOutlet, RouterLink],
  templateUrl: './admin.component.html',
  styleUrl: './admin.component.css'
})
export class AdminComponent implements OnInit {

  constructor(private router:Router){}

  name: string | null = ''
  isLoggedIn: boolean = false;
  username: string | null = '';



  ngOnInit(): void {
 
      this.loadUser()
     
  }


  // Load Logged-in User
    loadUser(): void {
  
      const token = localStorage.getItem('token');
      const username = localStorage.getItem('username');
      const name = localStorage.getItem('name');
  
      this.isLoggedIn = !!token;
  
      this.username = username;
      this.name=name;
  
    }


  // Logout
  logout(): void {

    localStorage.clear();

    this.isLoggedIn = false;
    this.username = '';

    this.router.navigate(['/login']);

  }

 


}
