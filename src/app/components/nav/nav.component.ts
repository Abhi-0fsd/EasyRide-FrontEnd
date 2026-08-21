import { Component, OnInit } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-nav',
  standalone: true,
  imports: [
    RouterLink,
    RouterLinkActive
  ],
  templateUrl: './nav.component.html',
  styleUrl: './nav.component.css'
})
export class NavComponent implements OnInit {

  isLoggedIn = false;
  isAdmin = false;

  name = '';

  constructor(
    private router: Router
  ) {}

  ngOnInit(): void {

    const token = localStorage.getItem('token');
    const role = localStorage.getItem('role');

    this.isLoggedIn = !!token;

    this.isAdmin = role === 'ADMIN';

    this.name = localStorage.getItem('name') || 'User';

  }

  logout(): void {

    localStorage.removeItem('token');
    localStorage.removeItem('role');
    localStorage.removeItem('username');
    localStorage.removeItem('name');

    this.isLoggedIn = false;
    this.isAdmin = false;

    this.router.navigate(['/login']);

  }

}