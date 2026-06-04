import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-contact',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ReactiveFormsModule],
  template: `
    <section class="page contact-page">
      <header class="page-hero page-hero--compact">
        <p class="page-eyebrow">Communication</p>
        <h1 class="page-title">Contact</h1>
        <p class="page-lead">Envoyez-nous un message — formulaire réactif avec validation.</p>
      </header>

      @if (submitted()) {
        <div class="success-banner" role="status">
          <span class="success-icon" aria-hidden="true">✓</span>
          <div>
            <strong>Message envoyé</strong>
            <p>Merci ! Votre message a bien été reçu (simulation).</p>
          </div>
        </div>
      }

      <form class="contact-form" [formGroup]="form" (ngSubmit)="onSubmit()">
        <div class="form-field" [class.has-error]="showError('nom')">
          <label class="field-label" for="nom">Nom complet</label>
          <input id="nom" class="field-input" type="text" formControlName="nom" autocomplete="name" />
          @if (showError('nom') && form.controls.nom.errors?.['required']) {
            <span class="field-error">Le nom est obligatoire.</span>
          }
          @if (showError('nom') && form.controls.nom.errors?.['minlength']) {
            <span class="field-error">Minimum 3 caractères.</span>
          }
        </div>

        <div class="form-field" [class.has-error]="showError('email')">
          <label class="field-label" for="email">Adresse e-mail</label>
          <input id="email" class="field-input" type="email" formControlName="email" autocomplete="email" />
          @if (showError('email') && form.controls.email.errors?.['required']) {
            <span class="field-error">L'email est obligatoire.</span>
          }
          @if (showError('email') && form.controls.email.errors?.['email']) {
            <span class="field-error">Format d'email invalide.</span>
          }
        </div>

        <div class="form-field" [class.has-error]="showError('message')">
          <label class="field-label" for="message">Message</label>
          <textarea id="message" class="field-input" rows="5" formControlName="message"></textarea>
          @if (showError('message') && form.controls.message.errors?.['required']) {
            <span class="field-error">Le message est obligatoire.</span>
          }
          @if (showError('message') && form.controls.message.errors?.['minlength']) {
            <span class="field-error">Minimum 10 caractères.</span>
          }
        </div>

        <button type="submit" class="btn btn-primary submit-btn" [disabled]="form.invalid">
          Envoyer le message
        </button>
      </form>
    </section>
  `,
  styles: `
    .contact-page {
      max-width: 560px;
    }
    .success-banner {
      display: flex;
      gap: 1rem;
      align-items: flex-start;
      padding: 1.25rem 1.5rem;
      margin-bottom: 1.5rem;
      background: rgba(163, 230, 53, 0.1);
      border: 1px solid rgba(163, 230, 53, 0.35);
      border-radius: var(--radius-lg);
      color: var(--lime);
    }
    .success-banner p {
      margin: 0.25rem 0 0;
      font-size: 0.9rem;
      color: var(--text-muted);
    }
    .success-icon {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 2rem;
      height: 2rem;
      border-radius: 50%;
      background: rgba(163, 230, 53, 0.2);
      font-weight: 700;
      flex-shrink: 0;
    }
    .contact-form {
      display: flex;
      flex-direction: column;
      gap: 1.35rem;
      padding: 1.75rem;
      background: var(--glass);
      backdrop-filter: blur(12px);
      border: 1px solid var(--border);
      border-radius: var(--radius-xl);
    }
    .form-field {
      display: flex;
      flex-direction: column;
      gap: 0.4rem;
    }
    .form-field.has-error .field-input {
      border-color: var(--coral);
    }
    textarea.field-input {
      resize: vertical;
      min-height: 120px;
    }
    .field-error {
      font-size: 0.82rem;
      color: var(--coral);
    }
    .submit-btn {
      align-self: flex-start;
      margin-top: 0.5rem;
    }
  `,
})
export class Contact {
  private readonly fb = inject(FormBuilder);

  readonly submitted = signal(false);

  readonly form = this.fb.nonNullable.group({
    nom: ['', [Validators.required, Validators.minLength(3)]],
    email: ['', [Validators.required, Validators.email]],
    message: ['', [Validators.required, Validators.minLength(10)]],
  });

  showError(field: 'nom' | 'email' | 'message'): boolean {
    const ctrl = this.form.controls[field];
    return ctrl.touched && ctrl.invalid;
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitted.set(true);
    this.form.reset();
  }
}
