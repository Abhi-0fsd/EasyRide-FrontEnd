import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { LoginDto } from '../../../models/loginDto.model';
import { AuthService } from '../../../services/auth.service';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  showPassword: boolean = false;
  logData: LoginDto = { username: "", password: "" }

  constructor(private authService: AuthService, private router: Router) { }



  loginForm() {
    this.authService.login(this.logData).subscribe(
      {
        next: (response) => {

          // Store user details
          localStorage.setItem('token', response.token);
          localStorage.setItem('username', response.username);
          localStorage.setItem('name', response.name);
          localStorage.setItem('role', response.role);

          alert('Login Successful');

          // Navigate to Home Page

          if (response.role == "ADMIN") {

            this.router.navigate(['/admin']);
          }

          else {
            this.router.navigate(['/home']);
          }



        },

      }
    );
  }



}
