import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-attendance',
  standalone: true,
  imports: [FormsModule, CommonModule, RouterLink],
  templateUrl: './attendance.html',
  styleUrls: ['./attendance.css'],
})
export class AttendanceComponent {
  loggedUser: any;
  myAttendance: any[] = [];

  constructor() {
    this.loggedUser = JSON.parse(localStorage.getItem('loggedUser') || '{}');
    this.loadAttendance();
  }

  loadAttendance() {
    const all = JSON.parse(localStorage.getItem('attendance') || '[]');
    this.myAttendance = all.filter(
      (a: any) => a.email === this.loggedUser.email
    );
  }

  punchIn() {
    navigator.geolocation.getCurrentPosition((pos) => {
      const all = JSON.parse(localStorage.getItem('attendance') || '[]');

      all.push({
        email: this.loggedUser.email,
        login: new Date().toLocaleString(),
        logout: '',
        lat: pos.coords.latitude,
        lng: pos.coords.longitude,
      });

      localStorage.setItem('attendance', JSON.stringify(all));
      this.loadAttendance();
    });
  }

  punchOut() {
    const all = JSON.parse(localStorage.getItem('attendance') || '[]');

    const last = all
      .filter((a: any) => a.email === this.loggedUser.email)
      .pop();

    if (!last || last.logout) {
      alert('No active session to punch out');
      return;
    }

    last.logout = new Date().toLocaleString();

    localStorage.setItem('attendance', JSON.stringify(all));
    this.loadAttendance();
  }
}
