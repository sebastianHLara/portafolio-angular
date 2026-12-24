import { Component, signal, inject} from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms'; 
 @Component ({
  selector: 'app-contact',
  imports: [ReactiveFormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
 })

 export class Contact {
  copied = signal(false);

  //propiedades 
  private emailUser = "batianhdzlara";
  private emailDomain = "gmail.com";
  private phoneParts = ["52", "64", "6259", "5372"];

  copyEmail () {  //función

    const fullEmail = `${this.emailUser}@${this.emailDomain}`;
    navigator.clipboard.writeText(fullEmail);

    this.copied.set(true); //para rfeedback del botón
    setTimeout(() => this.copied.set(false), 2000);

  }
  
  openWhatsApp () { //función

    const phone = this.phoneParts.join("");
    const text = encodeURIComponent("Hola Sebastián, vi tu portafolio y me gustaría platicar sobre un proyecto.");
        console.log("funcionando");

    window.open(`https://wa.me/${phone}?text=${text}`, '_blank', 'noopener,noreferrer');

  }

  //Formulario 
    private fb = inject(FormBuilder);
    isSubmitted = signal(false);

    contactForm = this.fb.group ({
      name: ["", [Validators.required, Validators.minLength(2)]],
      email: ["", [Validators.required, Validators.email]],
      message: ['', [Validators.required, Validators.minLength(10)]],
    });

    onSubmit () {
      if (this.contactForm.invalid) {
        this.contactForm.markAllAsTouched();
        return;
      }
      console.log(this.contactForm.value);
      this.isSubmitted.set(true);
      this.contactForm.reset();
       }


 }

