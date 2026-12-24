import { Component } from '@angular/core';

import { Navbar } from './layout/navbar/navbar';
import { Hero } from './sections/hero/hero';
import { About } from './sections/about/about';
import { Contact } from './sections/contact/contact';
import { Projects } from './sections/projects/projects';
import { Skills } from './sections/skills/skills';
import { Footer } from './layout/footer/footer';

@Component({
  imports: [
    Navbar,
    Hero,
    About,
    Contact,
    Projects,
    Skills, Footer],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = 'nuevo-portafolio';
}
