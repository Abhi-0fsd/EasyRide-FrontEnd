import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UsersService } from '../../services/users.service';
import { UserDto } from '../../models/usersDto.model';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './users.component.html',
  styleUrls: ['./users.component.css']
})
export class UsersComponent implements OnInit {

  private userService = inject(UsersService);

  showModal = false;

  userList: UserDto[] = [];

  newUser: UserDto = {
    userId: 0,
    username: '',
    password: '',
    role: ''
  };

  ngOnInit(): void {
    this.getAllUsers();
  }

  // Get All Users
  getAllUsers(): void {
    this.userService.getAllUsers().subscribe({
      next: (response: UserDto[]) => {
        this.userList = response;
      },
      error: (err) => {
        console.error('Error fetching users:', err);
      }
    });
  }

  // Open Add User Modal
  openAddUser(): void {
    this.newUser = {
      userId: 0,
      username: '',
      password: '',
      role: ''
    };

    this.showModal = true;
  }

  // Open Edit User Modal
  editUser(user: UserDto): void {
    this.newUser = {
      userId: user.userId,
      username: user.username,
      password: '', // Keep blank while editing
      role: user.role
    };

    this.showModal = true;
  }

  // Close Modal
  closeModal(): void {
    this.showModal = false;
  }

  // Save (Add or Update)
  saveUser(): void {
    if (this.newUser.userId === 0) {
      this.addUser();
    } else {
      this.updateUser();
    }
  }

  // Add User
  addUser(): void {
    this.userService.addUser(this.newUser).subscribe({
      next: () => {
        alert('User Added Successfully');
        this.closeModal();
        this.getAllUsers();
      },
      error: (err) => {
        console.error('Error adding user:', err);
      }
    });
  }

  // Update User
  updateUser(): void {
    this.userService.updateUser(this.newUser).subscribe({
      next: () => {
        alert('User Updated Successfully');
        this.closeModal();
        this.getAllUsers();
      },
      error: (err) => {
        console.error('Error updating user:', err);
      }
    });
  }

  // Delete User
  deleteUser(id: number): void {
    if (!confirm('Are you sure you want to delete this user?')) {
      return;
    }

    this.userService.deleteUser(id).subscribe({
      next: () => {
        alert('User Deleted Successfully');
        this.getAllUsers();
      },
      error: (err) => {
        console.error('Error deleting user:', err);
      }
    });
  }
}