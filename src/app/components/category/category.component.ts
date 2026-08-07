import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { CategoryDto } from '../../models/categoryDto.model';
import { CategoryService } from '../../services/category.service';


@Component({
  selector: 'app-category',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './category.component.html',
  styleUrl: './category.component.css'
})
export class CategoryComponent implements OnInit {

  constructor(private categoryService: CategoryService) { }

  category: CategoryDto = {
    categoryId: null,
    categoryName: '',
    description: ''
  };

  categoryList: CategoryDto[] = [];

  ngOnInit(): void {
    this.getAllCategories();
   
  }

  getAllCategories() {
    this.categoryService.getAllCategories().subscribe({
      next: (response) => {
        this.categoryList = response;
      },
      error: (err) => {
        console.error(err);
      }
    });
  }

  addCategory(category: CategoryDto) {

    this.categoryService.addCategory(category).subscribe({
      next: (response) => {
        this.categoryList.push(response);
        this.reset();
      },
      error: (err) => {
        console.error(err);
      }
    });

  }

  editCategory(category: CategoryDto) {
    this.category = { ...category };
  }

  updateCategory() {

    this.categoryService.updateCategory(this.category).subscribe({

      next: () => {

        const index = this.categoryList.findIndex(
          c => c.categoryId === this.category.categoryId
        );

        if (index !== -1) {
          this.categoryList[index] = { ...this.category };
        }

        this.reset();

      },
      error: (err) => {
        console.error(err);
      }

    });

  }

  deleteCategory(id: number) {

    if (!confirm("Delete this category?")) {
      return;
    }

    this.categoryService.deleteCategory(id).subscribe({

      next: () => {

        this.categoryList = this.categoryList.filter(
          c => c.categoryId !== id
        );

      },
      error: (err) => {
        console.error(err);
      }

    });

  }

  reset() {

    this.category = {
      categoryId: null,
      categoryName: '',
      description: ''
    };

  }

}