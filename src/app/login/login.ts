import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css'],
})
export class LoginComponent {
  email = '';
  password = '';

  constructor(private router: Router) {
    localStorage.removeItem('loggedUser'); // force logout on load
    this.seedDefaultUsers();
  }

  // Create default Super Admin only first time
  seedDefaultUsers() {
    const users = JSON.parse(localStorage.getItem('users') || '[]');

    if (users.length === 0) {
      users.push({
        email: 'super@admin.com',
        password: '123456',
        role: 'superadmin',
      });

      localStorage.setItem('users', JSON.stringify(users));
    }
  }

  login() {
    const users = JSON.parse(localStorage.getItem('users') || '[]');

    const user = users.find(
      (u: any) => u.email === this.email && u.password === this.password
    );

    if (!user) {
      alert('Invalid credentials');
      return;
    }

    localStorage.setItem('loggedUser', JSON.stringify(user));

    if (user.role === 'superadmin') {
      this.router.navigate(['/dashboard']);
    } else if (user.role === 'admin') {
      this.router.navigate(['/admin-dashboard']);
    } else {
      this.router.navigate(['/attendance']);
    }
  }
}
