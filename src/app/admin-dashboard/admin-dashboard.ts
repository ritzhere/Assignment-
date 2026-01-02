import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [FormsModule, CommonModule, RouterLink],
  templateUrl: './admin-dashboard.html',
  styleUrls: ['./admin-dashboard.css'],
})
export class AdminDashboardComponent {
  users: any[] = [];
  attendance: any[] = [];

  newUser = { email: '', password: '', role: 'user' };

  constructor() {
    this.loadUsers();
    this.loadAttendance();
  }

  loadUsers() {
    const allUsers = JSON.parse(localStorage.getItem('users') || '[]');
    this.users = allUsers.filter((u: any) => u.role === 'user');
  }

  loadAttendance() {
    this.attendance = JSON.parse(localStorage.getItem('attendance') || '[]');
  }

  createUser() {
    if (!this.newUser.email || !this.newUser.password) {
      alert('Email & Password required');
      return;
    }

    const allUsers = JSON.parse(localStorage.getItem('users') || '[]');

    allUsers.push({
      email: this.newUser.email,
      password: this.newUser.password,
      role: 'user',
    });

    localStorage.setItem('users', JSON.stringify(allUsers));

    this.newUser = { email: '', password: '', role: 'user' };
    this.loadUsers();
  }
}
