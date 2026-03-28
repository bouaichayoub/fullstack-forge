import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, MatIconModule],
  template: `
    <div class="page">
      <h1>My Profile</h1>
      <p class="subtitle">Your account information</p>

      <div class="profile-card">
        <div class="profile-header">
          <div class="avatar-lg">{{ initials() }}</div>
          <div>
            <h2>{{ authService.currentUser()?.firstName }} {{ authService.currentUser()?.lastName }}</h2>
            <p>{{ authService.currentUser()?.email }}</p>
            <span class="role-badge">{{ authService.currentUser()?.role }}</span>
          </div>
        </div>

        <div class="divider"></div>

        <div class="detail-grid">
          <div class="detail-item">
            <span class="detail-label"><mat-icon>badge</mat-icon> User ID</span>
            <span class="detail-value">#{{ authService.currentUser()?.id }}</span>
          </div>
          <div class="detail-item">
            <span class="detail-label"><mat-icon>email</mat-icon> Email</span>
            <span class="detail-value">{{ authService.currentUser()?.email }}</span>
          </div>
          <div class="detail-item">
            <span class="detail-label"><mat-icon>person</mat-icon> First name</span>
            <span class="detail-value">{{ authService.currentUser()?.firstName }}</span>
          </div>
          <div class="detail-item">
            <span class="detail-label"><mat-icon>person</mat-icon> Last name</span>
            <span class="detail-value">{{ authService.currentUser()?.lastName }}</span>
          </div>
          <div class="detail-item">
            <span class="detail-label"><mat-icon>shield</mat-icon> Role</span>
            <span class="detail-value">{{ authService.currentUser()?.role }}</span>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .page { padding: 2rem; max-width: 680px; }
    h1 { font-size: 1.75rem; font-weight: 700; color: #1a1a2e; margin: 0 0 0.25rem; }
    .subtitle { color: #6b7280; margin: 0 0 2rem; }
    .profile-card { background: white; border-radius: 16px; padding: 2rem; box-shadow: 0 1px 4px rgba(0,0,0,0.06); }
    .profile-header { display: flex; align-items: center; gap: 1.5rem; margin-bottom: 1.5rem; }
    .avatar-lg {
      width: 72px; height: 72px; border-radius: 50%;
      background: #6366f1; color: white;
      display: flex; align-items: center; justify-content: center;
      font-size: 1.5rem; font-weight: 700; flex-shrink: 0;
    }
    .profile-header h2 { font-size: 1.25rem; font-weight: 700; color: #1a1a2e; margin: 0 0 0.25rem; }
    .profile-header p { color: #6b7280; margin: 0 0 0.5rem; font-size: 0.9rem; }
    .role-badge {
      display: inline-block; padding: 2px 10px; border-radius: 99px;
      font-size: 0.75rem; font-weight: 600;
      background: #ede9fe; color: #7c3aed;
    }
    .divider { height: 1px; background: #f1f5f9; margin-bottom: 1.5rem; }
    .detail-grid { display: flex; flex-direction: column; gap: 1rem; }
    .detail-item { display: flex; justify-content: space-between; align-items: center; padding: 0.75rem; background: #f8f9fb; border-radius: 8px; }
    .detail-label { display: flex; align-items: center; gap: 6px; font-size: 0.875rem; color: #6b7280; }
    .detail-label mat-icon { font-size: 16px; width: 16px; height: 16px; }
    .detail-value { font-size: 0.875rem; font-weight: 600; color: #1a1a2e; }
  `]
})
export class ProfileComponent {
  constructor(public authService: AuthService) {}

  initials(): string {
    const user = this.authService.currentUser();
    if (!user) return '?';
    return `${user.firstName[0]}${user.lastName[0]}`.toUpperCase();
  }
}
