import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { CategoryDto } from '../models/categoryDto.model';

@Injectable({
  providedIn: 'root'
})
export class CategoryService {

  constructor(private http: HttpClient) { }

  apiUrl = "http://localhost:8080/api/category";

  getAllCategories(): Observable<CategoryDto[]> {
    return this.http.get<CategoryDto[]>(this.apiUrl);
  }

  addCategory(category: CategoryDto): Observable<CategoryDto> {
  
    return this.http.post<CategoryDto>(this.apiUrl, category);
  }

  updateCategory(category: CategoryDto): Observable<CategoryDto> {
    return this.http.put<CategoryDto>(
      `${this.apiUrl}/${category.categoryId}`,
      category
    );
  }

  deleteCategory(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }

}