import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { CategoryDto } from '../models/categoryDto.model';
import { LoginDto } from '../models/loginDto.model';
import { LoginResponseDto } from '../models/loginResponseDto.model';
import { RegisterDto } from '../models/registerDto.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

   // http = inject(HttpClient)
 constructor(private http: HttpClient) { }

  apiUrl = "http://localhost:8080/api/auth";


  login(user:LoginDto):Observable<LoginResponseDto>
  {
      return this.http.post <LoginResponseDto>(this.apiUrl+"/login",user);
  }


  register(data: RegisterDto) {
  return this.http.post(
    'http://localhost:8080/api/auth/register',
    data
  );
}


 

}
