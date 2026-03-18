import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-quote-form',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './quote-form.component.html',
  styleUrl: './quote-form.component.scss'
})
export class QuoteFormComponent implements OnInit {
  quoteForm!: FormGroup;
  isSubmitting = false;
  submitSuccess = false;
  submitError = false;

  constructor(
    private fb: FormBuilder,
    private http: HttpClient
  ) {}

  ngOnInit() {
    this.quoteForm = this.fb.group({
      firstName: ['', [Validators.required]],
      lastName: [''],
      phone: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      homeAddress: ['', [Validators.required]],
      serviceType: ['', [Validators.required]],
      message: [''],
      consent: [false, [Validators.requiredTrue]]
    });
  }

  onSubmit() {
    if (this.quoteForm.invalid) {
      this.markFormGroupTouched(this.quoteForm);
      return;
    }

    this.isSubmitting = true;
    this.submitSuccess = false;
    this.submitError = false;

    const formData = this.quoteForm.value;

    this.http
      .post<{ success: boolean; error?: string }>('/api/quote', {
        firstName: formData.firstName,
        lastName: formData.lastName,
        phone: formData.phone,
        email: formData.email,
        homeAddress: formData.homeAddress,
        serviceType: formData.serviceType,
        message: formData.message,
        consent: formData.consent
      })
      .subscribe({
        next: () => {
          this.submitSuccess = true;
          this.isSubmitting = false;
          this.quoteForm.reset({ firstName: '', lastName: '', phone: '', email: '', homeAddress: '', serviceType: '', message: '', consent: false });
          setTimeout(() => { this.submitSuccess = false; }, 5000);
        },
        error: () => {
          this.submitError = true;
          this.isSubmitting = false;
          setTimeout(() => { this.submitError = false; }, 5000);
        }
      });
  }

  private markFormGroupTouched(formGroup: FormGroup) {
    Object.keys(formGroup.controls).forEach((key) => {
      const control = formGroup.get(key);
      control?.markAsTouched();

      if (control instanceof FormGroup) {
        this.markFormGroupTouched(control);
      }
    });
  }
}
