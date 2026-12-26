import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-hero',
  styleUrl: './hero.css',
  templateUrl: './hero.html',
})
export class Hero {
  
  private phoneParts = ["52", "64", "6259", "5372"];

  openWhatsApp () { //función

    const phone = this.phoneParts.join("");
    const text = encodeURIComponent("Hola Sebastián, vi tu portafolio y me gustaría platicar sobre un proyecto.");
        console.log("funcionando");

    window.open(`https://wa.me/${phone}?text=${text}`, '_blank', 'noopener,noreferrer');

  }
}
