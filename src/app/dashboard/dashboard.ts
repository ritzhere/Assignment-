import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [FormsModule, RouterLink, CommonModule],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css'],
})
export class DashboardComponent {
  users: any[] = [];
  attendance: any[] = []; // 👈 THIS is the missing property

  newUser = { email: '', password: '', role: 'user' };

  constructor() {
    this.loadUsers();
    this.loadAttendance();
  }

  loadUsers() {
    this.users = JSON.parse(localStorage.getItem('users') || '[]');
  }

  loadAttendance() {
    this.attendance = JSON.parse(localStorage.getItem('attendance') || '[]');
  }

  createUser() {
    if (!this.newUser.email || !this.newUser.password) {
      alert('Email & Password required');
      return;
    }

    this.users.push({
      email: this.newUser.email,
      password: this.newUser.password,
      role: this.newUser.role,
    });

    localStorage.setItem('users', JSON.stringify(this.users));

    this.newUser = { email: '', password: '', role: 'user' };
    this.loadUsers();
  }

  deleteUser(index: number) {
    this.users.splice(index, 1);
    localStorage.setItem('users', JSON.stringify(this.users));
    this.loadUsers();
  }
}
