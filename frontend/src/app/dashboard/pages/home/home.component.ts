import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatIconModule],
  template: `
    <div class="page">
      <div class="page-header">
        <h1>Welcome back, {{ authService.currentUser()?.firstName }} 👋</h1>
        <p class="subtitle">Your dashboard is ready. Here's what's happening.</p>
      </div>

      <div class="stats-grid">
        <div class="stat-card">
          <div class="stat-icon purple"><mat-icon>people</mat-icon></div>
          <div class="stat-body">
            <span class="stat-value">—</span>
            <span class="stat-label">Total Users</span>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon green"><mat-icon>check_circle</mat-icon></div>
          <div class="stat-body">
            <span class="stat-value">Active</span>
            <span class="stat-label">Account Status</span>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon indigo"><mat-icon>shield</mat-icon></div>
          <div class="stat-body">
            <span class="stat-value">{{ authService.currentUser()?.role }}</span>
            <span class="stat-label">Access Level</span>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon amber"><mat-icon>token</mat-icon></div>
          <div class="stat-body">
            <span class="stat-value">JWT</span>
            <span class="stat-label">Auth Method</span>
          </div>
        </div>
      </div>

      <div class="info-card">
        <h2>🚀 Starter Kit Active</h2>
        <p>This dashboard shell is included in FullStack Forge. Extend it by adding your own pages, components and API calls. The auth layer, interceptors and guards are all wired up and ready.</p>
        <div class="checklist">
          <div class="check-item">✅ JWT access + refresh token auth</div>
          <div class="check-item">✅ Role-based route guards (USER / ADMIN)</div>
          <div class="check-item">✅ Silent token refresh interceptor</div>
          <div class="check-item">✅ Angular signals for reactive state</div>
          <div class="check-item">✅ Spring Boot backend — fully connected</div>
          <div class="check-item">✅ Docker Compose — one command to run all</div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .page { padding: 2rem; max-width: 1000px; }
    .page-header { margin-bottom: 2rem; }
    .page-header h1 { font-size: 1.75rem; font-weight: 700; color: #1a1a2e; margin: 0 0 0.25rem; }
    .subtitle { color: #6b7280; margin: 0; }
    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
      gap: 1rem;
      margin-bottom: 1.5rem;
    }
    .stat-card {
      background: white;
      border-radius: 12px;
      padding: 1.25rem;
      display: flex;
      align-items: center;
      gap: 1rem;
      box-shadow: 0 1px 4px rgba(0,0,0,0.06);
    }
    .stat-icon {
      width: 44px;
      height: 44px;
      border-radius: 10px;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }
    .stat-icon.purple { background: #ede9fe; color: #7c3aed; }
    .stat-icon.green { background: #dcfce7; color: #16a34a; }
    .stat-icon.indigo { background: #e0e7ff; color: #4338ca; }
    .stat-icon.amber { background: #fef3c7; color: #d97706; }
    .stat-body { display: flex; flex-direction: column; }
    .stat-value { font-size: 1.1rem; font-weight: 700; color: #1a1a2e; }
    .stat-label { font-size: 0.8rem; color: #6b7280; }
    .info-card {
      background: white;
      border-radius: 12px;
      padding: 1.75rem;
      box-shadow: 0 1px 4px rgba(0,0,0,0.06);
    }
    .info-card h2 { font-size: 1.1rem; font-weight: 700; margin: 0 0 0.5rem; color: #1a1a2e; }
    .info-card p { color: #6b7280; margin: 0 0 1.25rem; line-height: 1.6; }
    .checklist { display: grid; grid-template-columns: 1fr 1fr; gap: 0.5rem; }
    .check-item { font-size: 0.875rem; color: #374151; }
  `]
})
export class HomeComponent {
  constructor(public authService: AuthService) {}
}
