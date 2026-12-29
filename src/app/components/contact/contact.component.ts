import { HttpClient } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { PORTFOLIO_CONTENT } from '../../data/portfolio-content';
import { environment } from '../../../environments/environment';

type ContactStatus = 'idle' | 'sending' | 'success' | 'error';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss'
})
export class ContactComponent {
  private readonly http = inject(HttpClient);

  readonly content = PORTFOLIO_CONTENT.contact;
  readonly emailUrl = PORTFOLIO_CONTENT.profile.links.email;
  readonly linkedinUrl = PORTFOLIO_CONTENT.profile.links.linkedin;
  readonly form = new FormGroup({
    name: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.maxLength(100)] }),
    email: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.email, Validators.maxLength(254)] }),
    subject: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.maxLength(120)] }),
    message: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.minLength(10), Validators.maxLength(4000)] }),
    website: new FormControl('', { nonNullable: true })
  });

  status: ContactStatus = 'idle';

  get statusMessage(): string {
    switch (this.status) {
      case 'sending': return this.content.sendingLabel;
      case 'success': return this.content.successMessage;
      case 'error': return this.content.errorMessage;
      default: return '';
    }
  }

  clearStatus(): void {
    if (this.status !== 'sending') {
      this.status = 'idle';
    }
  }

  submit(): void {
    if (this.form.invalid || this.status === 'sending') {
      this.form.markAllAsTouched();
      return;
    }

    this.status = 'sending';
    this.http.post(environment.contactApiUrl, this.form.getRawValue()).subscribe({
      next: () => {
        this.status = 'success';
        this.form.reset();
      },
      error: () => {
        this.status = 'error';
      }
    });
  }
}