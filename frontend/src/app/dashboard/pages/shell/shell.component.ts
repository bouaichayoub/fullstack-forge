import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-shell',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive, MatIconModule, MatButtonModule],
  template: `
    <div class="shell">

      <!-- Sidebar -->
      <aside class="sidebar">
        <div class="sidebar-brand">
          <span class="brand-icon">⚡</span>
          <span class="brand-name">Forge</span>
        </div>

        <nav class="sidebar-nav">
          <a routerLink="/dashboard" routerLinkActive="active" [routerLinkActiveOptions]="{exact: true}" class="nav-item">
            <mat-icon>dashboard</mat-icon>
            <span>Dashboard</span>
          </a>
          <a routerLink="/dashboard/profile" routerLinkActive="active" class="nav-item">
            <mat-icon>person</mat-icon>
            <span>Profile</span>
          </a>
          @if (authService.isAdmin()) {
            <div class="nav-section-label">Admin</div>
            <a routerLink="/dashboard/users" routerLinkActive="active" class="nav-item">
              <mat-icon>group</mat-icon>
              <span>Users</span>
            </a>
          }
        </nav>

        <div class="sidebar-footer">
          <div class="user-pill">
            <div class="avatar">
              {{ initials() }}
            </div>
            <div class="user-info">
              <span class="user-name">{{ authService.currentUser()?.firstName }}</span>
              <span class="user-role">{{ authService.currentUser()?.role }}</span>
            </div>
          </div>
          <button mat-icon-button (click)="authService.logout()" title="Sign out">
            <mat-icon>logout</mat-icon>
          </button>
        </div>
      </aside>

      <!-- Main content -->
      <main class="main-content">
        <router-outlet />
      </main>

    </div>
  `,
  styles: [`
    .shell {
      display: flex;
      height: 100vh;
      overflow: hidden;
      background: #f8f9fb;
    }
    .sidebar {
      width: 240px;
      background: #1a1a2e;
      display: flex;
      flex-direction: column;
      flex-shrink: 0;
    }
    .sidebar-brand {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 1.5rem 1.25rem 1rem;
      border-bottom: 1px solid rgba(255,255,255,0.08);
    }
    .brand-icon { font-size: 1.5rem; }
    .brand-name {
      font-size: 1.2rem;
      font-weight: 700;
      color: white;
      letter-spacing: 0.02em;
    }
    .sidebar-nav {
      flex: 1;
      padding: 1rem 0.75rem;
      display: flex;
      flex-direction: column;
      gap: 4px;
    }
    .nav-section-label {
      font-size: 0.7rem;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: rgba(255,255,255,0.3);
      padding: 1rem 0.5rem 0.25rem;
    }
    .nav-item {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 0.6rem 0.75rem;
      border-radius: 8px;
      color: rgba(255,255,255,0.6);
      text-decoration: none;
      font-size: 0.9rem;
      transition: all 0.15s;
    }
    .nav-item:hover { background: rgba(255,255,255,0.08); color: white; }
    .nav-item.active { background: #6366f1; color: white; }
    .nav-item mat-icon { font-size: 18px; width: 18px; height: 18px; }
    .sidebar-footer {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 1rem;
      border-top: 1px solid rgba(255,255,255,0.08);
    }
    .user-pill { display: flex; align-items: center; gap: 8px; flex: 1; overflow: hidden; }
    .avatar {
      width: 32px;
      height: 32px;
      border-radius: 50%;
      background: #6366f1;
      color: white;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 0.75rem;
      font-weight: 700;
      flex-shrink: 0;
    }
    .user-info { display: flex; flex-direction: column; overflow: hidden; }
    .user-name { font-size: 0.85rem; font-weight: 600; color: white; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .user-role { font-size: 0.7rem; color: rgba(255,255,255,0.4); }
    .sidebar-footer button { color: rgba(255,255,255,0.4); }
    .main-content { flex: 1; overflow-y: auto; }
  `]
})
export class ShellComponent {

  constructor(public authService: AuthService) {}

  initials(): string {
    const user = this.authService.currentUser();
    if (!user) return '?';
    return `${user.firstName[0]}${user.lastName[0]}`.toUpperCase();
  }
}
