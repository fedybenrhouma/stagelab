import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="dashboard-container">
      <header class="dashboard-header">
        <h1>Welcome to StageLAB</h1>
        <div class="user-info" *ngIf="currentUser">
          <span>{{ currentUser.user.firstName }} {{ currentUser.user.lastName }}</span>
          <span class="role-badge">{{ currentUser.user.role }}</span>
          <button (click)="logout()" class="logout-btn">Logout</button>
        </div>
      </header>

      <div class="dashboard-content">
        <div class="welcome-message">
          <h2>Welcome to your Dashboard</h2>
          <p>You are logged in as a {{ currentUser?.user.role }}</p>
        </div>

        <!-- Student-specific content -->
        <div *ngIf="isStudent()" class="role-specific-content">
          <h3>Student Dashboard</h3>
          <p>Here you can:</p>
          <ul>
            <li>Submit your internship reports</li>
            <li>Track your submissions</li>
            <li>View supervisor feedback</li>
          </ul>
        </div>

        <!-- Supervisor-specific content -->
        <div *ngIf="isSupervisor()" class="role-specific-content">
          <h3>Supervisor Dashboard</h3>
          <p>Here you can:</p>
          <ul>
            <li>Review student submissions</li>
            <li>Provide feedback</li>
            <li>Manage your students</li>
          </ul>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .dashboard-container {
      padding: 20px;
      max-width: 1200px;
      margin: 0 auto;
    }

    .dashboard-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 1rem;
      background-color: #f8f9fa;
      border-radius: 8px;
      margin-bottom: 2rem;
    }

    .user-info {
      display: flex;
      align-items: center;
      gap: 1rem;
    }

    .role-badge {
      padding: 0.25rem 0.75rem;
      background-color: #007bff;
      color: white;
      border-radius: 20px;
      font-size: 0.875rem;
      text-transform: capitalize;
    }

    .logout-btn {
      padding: 0.5rem 1rem;
      background-color: #dc3545;
      color: white;
      border: none;
      border-radius: 4px;
      cursor: pointer;
    }

    .logout-btn:hover {
      background-color: #c82333;
    }

    .dashboard-content {
      background-color: white;
      padding: 2rem;
      border-radius: 8px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }

    .welcome-message {
      margin-bottom: 2rem;
      padding-bottom: 1rem;
      border-bottom: 1px solid #dee2e6;
    }

    .role-specific-content {
      background-color: #f8f9fa;
      padding: 1.5rem;
      border-radius: 8px;
      margin-top: 1rem;
    }

    .role-specific-content h3 {
      color: #007bff;
      margin-bottom: 1rem;
    }

    .role-specific-content ul {
      list-style-type: none;
      padding: 0;
    }

    .role-specific-content li {
      margin-bottom: 0.5rem;
      padding-left: 1.5rem;
      position: relative;
    }

    .role-specific-content li:before {
      content: "•";
      position: absolute;
      left: 0;
      color: #007bff;
    }
  `]
})
export class DashboardComponent implements OnInit {
  currentUser: any = null;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit() {
    this.authService.currentUser$.subscribe(user => {
      this.currentUser = user;
      if (!user) {
        this.router.navigate(['/login']);
      }
    });
  }

  isStudent(): boolean {
    return this.currentUser?.user.role === 'student';
  }

  isSupervisor(): boolean {
    return this.currentUser?.user.role === 'supervisor';
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}