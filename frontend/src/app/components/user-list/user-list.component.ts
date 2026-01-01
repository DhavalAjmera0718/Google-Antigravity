import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { User } from '../../models/user.model';
import { UserService } from '../../services/user.service';

@Component({
    selector: 'app-user-list',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './user-list.component.html',
    styleUrls: ['./user-list.component.scss']
})
export class UserListComponent implements OnInit {
    users: User[] = [];
    loading = false;
    showToast = false;
    toastMessage = '';
    toastType: 'success' | 'error' = 'success';

    // Statistics
    totalUsers = 0;
    activeUsers = 0;
    adminCount = 0;

    constructor(
        private userService: UserService,
        private router: Router
    ) { }

    ngOnInit(): void {
        this.loadUsers();
    }

    loadUsers(): void {
        this.loading = true;
        this.userService.getAllUsers().subscribe({
            next: (data) => {
                this.users = data;
                this.calculateStats();
                this.loading = false;
            },
            error: (error) => {
                this.showMessage('Error loading users: ' + error.message, 'error');
                this.loading = false;
            }
        });
    }

    calculateStats(): void {
        this.totalUsers = this.users.length;
        this.activeUsers = this.users.length; // All users are active in this simple example
        this.adminCount = this.users.filter(u => u.role === 'Admin').length;
    }

    addUser(): void {
        this.router.navigate(['/users/new']);
    }

    editUser(id: number): void {
        this.router.navigate(['/users/edit', id]);
    }

    deleteUser(id: number): void {
        if (confirm('Are you sure you want to delete this user?')) {
            this.userService.deleteUser(id).subscribe({
                next: () => {
                    this.showMessage('User deleted successfully', 'success');
                    this.loadUsers();
                },
                error: (error) => {
                    this.showMessage('Error deleting user: ' + error.message, 'error');
                }
            });
        }
    }

    private showMessage(message: string, type: 'success' | 'error'): void {
        this.toastMessage = message;
        this.toastType = type;
        this.showToast = true;
        setTimeout(() => {
            this.showToast = false;
        }, 3000);
    }

    getRoleBadgeClass(role: string): string {
        const classes: { [key: string]: string } = {
            'Admin': 'badge-admin',
            'Manager': 'badge-manager',
            'Developer': 'badge-developer',
            'Designer': 'badge-designer',
            'Analyst': 'badge-analyst',
        };
        return classes[role] || 'badge-developer';
    }

    getInitials(name: string): string {
        return name
            .split(' ')
            .map(n => n[0])
            .join('')
            .toUpperCase()
            .substring(0, 2);
    }
}
