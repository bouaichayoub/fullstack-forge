import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { environment } from '../../../../environments/environment';
import { UserProfile } from '../../../shared/models/auth.models';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [CommonModule, MatIconModule, MatButtonModule, MatProgressSpinnerModule],
  template: `
    <div class="page">
      <div class="page-header">
        <div>
          <h1>User Management</h1>
          <p class="subtitle">Admin view — all registered users</p>
        </div>
        <div class="badge admin-badge"><mat-icon>shield</mat-icon> Admin Only</div>
      </div>

      @if (loading()) {
        <div class="loading-state">
          <mat-spinner diameter="36" />
        </div>
      }

      @if (!loading() && users().length) {
        <div class="table-card">
          <table>
            <thead>
              <tr>
                <th>User</th>
                <th>Email</th>
                <th>Role</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              @for (user of users(); track user.id) {
                <tr>
                  <td>
                    <div class="user-cell">
                      <div class="avatar">{{ initials(user) }}</div>
                      <span>{{ user.firstName }} {{ user.lastName }}</span>
                    </div>
                  </td>
                  <td class="muted">{{ user.email }}</td>
                  <td>
                    <span class="role-badge" [class.admin]="user.role === 'ADMIN'">
                      {{ user.role }}
                    </span>
                  </td>
                  <td>
                    <button mat-icon-button color="warn" title="Delete user" (click)="deleteUser(user.id)">
                      <mat-icon>delete_outline</mat-icon>
                    </button>
                  </td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      }
    </div>
  `,
  styles: [`
    .page { padding: 2rem; max-width: 900px; }
    .page-header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 2rem; }
    .page-header h1 { font-size: 1.75rem; font-weight: 700; color: #1a1a2e; margin: 0 0 0.25rem; }
    .subtitle { color: #6b7280; margin: 0; }
    .admin-badge {
      display: flex;
      align-items: center;
      gap: 4px;
      background: #fef3c7;
      color: #d97706;
      padding: 6px 12px;
      border-radius: 8px;
      font-size: 0.8rem;
      font-weight: 600;
    }
    .loading-state { display: flex; justify-content: center; padding: 4rem; }
    .table-card {
      background: white;
      border-radius: 12px;
      overflow: hidden;
      box-shadow: 0 1px 4px rgba(0,0,0,0.06);
    }
    table { width: 100%; border-collapse: collapse; }
    thead tr { border-bottom: 1px solid #f1f5f9; }
    th { padding: 0.875rem 1.25rem; text-align: left; font-size: 0.75rem; font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em; color: #9ca3af; }
    td { padding: 0.875rem 1.25rem; font-size: 0.9rem; color: #374151; border-bottom: 1px solid #f8fafc; }
    tr:last-child td { border-bottom: none; }
    .user-cell { display: flex; align-items: center; gap: 10px; }
    .avatar {
      width: 32px; height: 32px; border-radius: 50%;
      background: #e0e7ff; color: #4338ca;
      display: flex; align-items: center; justify-content: center;
      font-size: 0.75rem; font-weight: 700;
    }
    .muted { color: #6b7280; }
    .role-badge {
      display: inline-block;
      padding: 2px 10px;
      border-radius: 99px;
      font-size: 0.75rem;
      font-weight: 600;
      background: #f1f5f9;
      color: #475569;
    }
    .role-badge.admin { background: #ede9fe; color: #7c3aed; }
  `]
})
export class UsersComponent implements OnInit {

  users = signal<UserProfile[]>([]);
  loading = signal(true);

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.http.get<UserProfile[]>(`${environment.apiUrl}/admin/users`).subscribe({
      next: (users) => { this.users.set(users); this.loading.set(false); },
      error: () => this.loading.set(false)
    });
  }

  deleteUser(id: number): void {
    if (!confirm('Delete this user?')) return;
    this.http.delete(`${environment.apiUrl}/admin/users/${id}`).subscribe({
      next: () => this.users.update(users => users.filter(u => u.id !== id))
    });
  }

  initials(user: UserProfile): string {
    return `${user.firstName[0]}${user.lastName[0]}`.toUpperCase();
  }
}
