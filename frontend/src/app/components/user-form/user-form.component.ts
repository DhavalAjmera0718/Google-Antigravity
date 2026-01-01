import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { User } from '../../models/user.model';
import { UserService } from '../../services/user.service';

@Component({
    selector: 'app-user-form',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule],
    templateUrl: './user-form.component.html',
    styleUrls: ['./user-form.component.scss']
})
export class UserFormComponent implements OnInit {
    userForm: FormGroup;
    isEditMode = false;
    userId?: number;
    loading = false;
    showToast = false;
    toastMessage = '';
    toastType: 'success' | 'error' = 'success';
    roles = ['Admin', 'Manager', 'Developer', 'Designer', 'Analyst'];

    constructor(
        private fb: FormBuilder,
        private userService: UserService,
        private router: Router,
        private route: ActivatedRoute
    ) {
        this.userForm = this.fb.group({
            name: ['', [Validators.required, Validators.minLength(2)]],
            email: ['', [Validators.required, Validators.email]],
            role: ['', Validators.required]
        });
    }

    ngOnInit(): void {
        const id = this.route.snapshot.paramMap.get('id');
        if (id) {
            this.isEditMode = true;
            this.userId = +id;
            this.loadUser(this.userId);
        }
    }

    loadUser(id: number): void {
        this.loading = true;
        this.userService.getUserById(id).subscribe({
            next: (user) => {
                this.userForm.patchValue({
                    name: user.name,
                    email: user.email,
                    role: user.role
                });
                this.loading = false;
            },
            error: (error) => {
                this.showMessage('Error loading user: ' + error.message, 'error');
                this.loading = false;
                this.router.navigate(['/users']);
            }
        });
    }

    onSubmit(): void {
        if (this.userForm.valid) {
            this.loading = true;
            const user: User = this.userForm.value;

            const operation = this.isEditMode
                ? this.userService.updateUser(this.userId!, user)
                : this.userService.createUser(user);

            operation.subscribe({
                next: () => {
                    this.showMessage(
                        `User ${this.isEditMode ? 'updated' : 'created'} successfully!`,
                        'success'
                    );
                    setTimeout(() => {
                        this.router.navigate(['/users']);
                    }, 1500);
                },
                error: (error) => {
                    this.showMessage('Error: ' + error.message, 'error');
                    this.loading = false;
                }
            });
        } else {
            this.markFormGroupTouched(this.userForm);
        }
    }

    onCancel(): void {
        this.router.navigate(['/users']);
    }

    private markFormGroupTouched(formGroup: FormGroup): void {
        Object.keys(formGroup.controls).forEach(key => {
            const control = formGroup.get(key);
            control?.markAsTouched();
        });
    }

    private showMessage(message: string, type: 'success' | 'error'): void {
        this.toastMessage = message;
        this.toastType = type;
        this.showToast = true;
        setTimeout(() => {
            this.showToast = false;
        }, 3000);
    }

    getFieldError(fieldName: string): string {
        const field = this.userForm.get(fieldName);
        if (field?.hasError('required')) {
            return `${fieldName.charAt(0).toUpperCase() + fieldName.slice(1)} is required`;
        }
        if (field?.hasError('email')) {
            return 'Please enter a valid email address';
        }
        if (field?.hasError('minlength')) {
            return `${fieldName.charAt(0).toUpperCase() + fieldName.slice(1)} must be at least 2 characters`;
        }
        return '';
    }

    isFieldInvalid(fieldName: string): boolean {
        const field = this.userForm.get(fieldName);
        return !!(field && field.invalid && field.touched);
    }
}
