import {
  Component,
  OnInit,
  Inject,
  PLATFORM_ID
} from '@angular/core';

import {
  CommonModule,
  isPlatformBrowser
} from '@angular/common';

import {
  Router,
  RouterModule
} from '@angular/router';

@Component({
  selector: 'app-profile',
  standalone: true,

  imports: [
    CommonModule,
    RouterModule
  ],

  templateUrl: './my-profile.component.html',
  styleUrls: ['./my-profile.component.css']
})
export class MyProfileComponent implements OnInit {

  user: any = {

    name: '',

    email: '',

    phone: '',

    address: '',

    city: '',

    state: '',

    username: ''

  };


  constructor(

    private router: Router,

    @Inject(PLATFORM_ID)
    private platformId: Object

  ) {}


  ngOnInit(): void {

    this.loadProfile();

  }


  // ==========================================
  // LOAD PROFILE
  // ==========================================

  loadProfile(): void {

    // Prevent localStorage error during SSR

    if (!isPlatformBrowser(this.platformId)) {

      return;

    }


    const name =
      localStorage.getItem('name');

    const username =
      localStorage.getItem('username');

    const email =
      localStorage.getItem('email');

    const phone =
      localStorage.getItem('phone');

    const address =
      localStorage.getItem('address');

    const city =
      localStorage.getItem('city');

    const state =
      localStorage.getItem('state');


    this.user = {

      name:
        name ||
        username ||
        'Pavi3',

      username:
        username ||
        'Pavi3',

      email:
        email ||
        'Not Available',

      phone:
        phone ||
        'Not Available',

      address:
        address ||
        'Not Available',

      city:
        city ||
        'Not Available',

      state:
        state ||
        'Not Available'

    };

  }


  // ==========================================
  // EDIT PROFILE
  // ==========================================

  editProfile(): void {

    this.router.navigate([
      '/edit-profile'
    ]);

  }


  // ==========================================
  // BACK
  // ==========================================

  goBack(): void {

    this.router.navigate([
      '/my-bookings'
    ]);

  }

}