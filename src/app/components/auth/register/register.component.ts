import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink, Router } from '@angular/router';
import { RegisterDto } from '../../../models/registerDto.model';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {

  showPassword = false;

  confirmPassword = '';

  regData: RegisterDto = {
    fullName: '',
    email: '',
    phone: '',
    password: '',
    role: 'CUSTOMER'
  };

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  register() {

    if (this.regData.password !== this.confirmPassword) {
      alert('Passwords do not match');
      return;
    }

    this.authService.register(this.regData).subscribe({
      next: (res) => {
        alert('Registration Successful');
        this.router.navigate(['/login']);
      },
      error: (err) => {
        console.log(err);
        alert('Registration Failed');
      }
    });
  }
}