import { Component, signal, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-contact',
  imports: [ReactiveFormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {
  copied = signal(false);

  // Propiedades
  private emailUser = 'bastianhdzlara';
  private emailDomain = 'gmail.com';
  private phoneParts = ['52', '64', '6259', '5372'];

  copyEmail() {
    const fullEmail = `${this.emailUser}@${this.emailDomain}`;
    navigator.clipboard.writeText(fullEmail);

    this.copied.set(true); // Feedback del botón
    setTimeout(() => this.copied.set(false), 2000);
  }

  openWhatsApp() {
    const phone = this.phoneParts.join('');
    const text = encodeURIComponent(
      'Hola Sebastián, vi tu portafolio y me gustaría platicar contigo sobre una oportunidad.'
    );
    window.open(`https://wa.me/${phone}?text=${text}`, '_blank', 'noopener,noreferrer');
  }

  // Formulario
  private fb = inject(FormBuilder);
  isSubmitted = signal(false);
  isSending = signal(false);
  errorMsg = signal('');

  contactForm = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    message: ['', [Validators.required, Validators.minLength(10)]],
  });

  async onSubmit() {
    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      return;
    }

    this.isSending.set(true);
    this.isSubmitted.set(false);
    this.errorMsg.set('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nombre: this.contactForm.value.name,
          correo: this.contactForm.value.email,
          mensaje: this.contactForm.value.message,
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.ok) {
        throw new Error(result.error || 'No se pudo enviar el mensaje.');
      }

      this.isSubmitted.set(true);
      this.contactForm.reset();
    } catch (error) {
      this.errorMsg.set(
        'Hubo un problema al enviar tu mensaje. Intenta de nuevo o escríbeme por WhatsApp.'
      );
    } finally {
      this.isSending.set(false);
    }
  }
}