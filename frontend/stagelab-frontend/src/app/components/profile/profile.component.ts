import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="profile-container">
      <h2>Mon Profil</h2>
      
      <div class="profile-info" *ngIf="currentUser">
        <p><strong>Email:</strong> {{ currentUser.email }}</p>
        <p><strong>Rôle:</strong> {{ currentUser.role === 'student' ? 'Étudiant' : 'Encadrant' }}</p>
      </div>

      <form [formGroup]="profileForm" (ngSubmit)="onSubmit()" class="profile-form">
        <div class="form-group">
          <label for="firstName">Prénom:</label>
          <input
            type="text"
            id="firstName"
            formControlName="firstName"
            class="form-control"
            [class.is-invalid]="firstName?.invalid && firstName?.touched"
          />
          <div class="invalid-feedback" *ngIf="firstName?.invalid && firstName?.touched">
            Le prénom est requis
          </div>
        </div>

        <div class="form-group">
          <label for="lastName">Nom:</label>
          <input
            type="text"
            id="lastName"
            formControlName="lastName"
            class="form-control"
            [class.is-invalid]="lastName?.invalid && lastName?.touched"
          />
          <div class="invalid-feedback" *ngIf="lastName?.invalid && lastName?.touched">
            Le nom est requis
          </div>
        </div>

        <button type="submit" [disabled]="profileForm.invalid || isLoading">
          {{ isLoading ? 'Mise à jour...' : 'Mettre à jour le profil' }}
        </button>

        <div class="success-message" *ngIf="successMessage">
          {{ successMessage }}
        </div>

        <div class="error-message" *ngIf="error">
          {{ error }}
        </div>
      </form>
    </div>
  `,
  styles: [`
    .profile-container {
      max-width: 600px;
      margin: 2rem auto;
      padding: 2rem;
      border-radius: 8px;
      box-shadow: 0 0 10px rgba(0,0,0,0.1);
    }

    .profile-info {
      margin-bottom: 2rem;
      padding: 1rem;
      background-color: #f8f9fa;
      border-radius: 4px;
    }

    .profile-form {
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }

    .form-group {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }

    .form-control {
      padding: 0.5rem;
      border: 1px solid #ddd;
      border-radius: 4px;
    }

    .form-control.is-invalid {
      border-color: #dc3545;
    }

    .invalid-feedback {
      color: #dc3545;
      font-size: 0.875rem;
    }

    button {
      padding: 0.75rem;
      background-color: #007bff;
      color: white;
      border: none;
      border-radius: 4px;
      cursor: pointer;
    }

    button:disabled {
      background-color: #ccc;
    }

    .success-message {
      color: #28a745;
      margin-top: 1rem;
      text-align: center;
    }

    .error-message {
      color: #dc3545;
      margin-top: 1rem;
      text-align: center;
    }
  `]
})
export class ProfileComponent implements OnInit {
  profileForm: FormGroup;
  currentUser: any = null;
  isLoading = false;
  error: string | null = null;
  successMessage: string | null = null;

  get firstName() { return this.profileForm.get('firstName'); }
  get lastName() { return this.profileForm.get('lastName'); }

  constructor(
    private fb: FormBuilder,
    private authService: AuthService
  ) {
    this.profileForm = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required]
    });
  }

  ngOnInit() {
    this.authService.currentUser$.subscribe(user => {
      this.currentUser = user?.user;
      if (this.currentUser) {
        this.profileForm.patchValue({
          firstName: this.currentUser.firstName,
          lastName: this.currentUser.lastName
        });
      }
    });
  }

  onSubmit() {
    if (this.profileForm.valid) {
      this.isLoading = true;
      this.error = null;
      this.successMessage = null;

      this.authService.updateProfile(this.profileForm.value).subscribe({
        next: (response) => {
          this.successMessage = 'Profil mis à jour avec succès';
          this.isLoading = false;
        },
        error: (err) => {
          this.error = err.error.message || 'Erreur lors de la mise à jour du profil';
          this.isLoading = false;
        }
      });
    }
  }
}