import { Component, signal } from '@angular/core';
import { ProjectCard } from '../../components/project-card/project-card';

export interface Project {
  id: number;
  title: string;
  shortDescription: string;
  fullDescription: string;
  image: string;
  tags: string[];
  link?: string;
}

@Component({
  selector: 'app-projects',
  imports: [ProjectCard],
  styleUrl: './projects.css',
  templateUrl: './projects.html',
})
export class Projects {
  projects: Project[] = [
  {
    id: 1,
    title: 'Cafetería Fusilli',
    shortDescription: 'Restaurante y cafetería',
    fullDescription: 'Sitio web responsivo para una cafetería diseñado para mejorar la presentación de su marca y menú. Implementé HTML, CSS y JavaScript, integrando un efecto de scroll parallax en el Hero para hacer la navegación más fluida.',
    image: '/projects/proyecto_1.png',
    tags: ['HTML', 'CSS', 'JavaScript'],
    link: '',
  },
  {
    id: 2,
    title: 'Trace App',
    shortDescription: 'Landing page',
    fullDescription: 'Landing page moderna de práctica pensada para una aplicación móvil. Utilicé JavaScript para manejar el estado dinámico de la interfaz mediante funciones y variables, simulando un comportamiento reactivo similar al de un hook o signal.',
    image: '/projects/proyecto_2.png',
    tags: ['HTML', 'CSS', 'JavaScript'],
    link: '',
  },
  {
    id: 3,
    title: 'Portafolio personal',
    shortDescription: 'Plantilla de portafolio',
    fullDescription: 'Diseño de portafolio web minimalista orientado a profesionistas independientes que buscan mostrar su perfil, servicios y contacto de forma clara y estructurada.',
    image: '/projects/proyecto_3.1.png',
    tags: ['HTML', 'CSS', 'Responsive'],
    link: '',
  },
  {
    id: 4,
    title: 'Centro Integral Pedro Páramo',
    shortDescription: 'Institución educativa',
    fullDescription: 'Sitio web informativo para una institución educativa, enfocado en organizar su oferta, datos de contacto e identidad visual de manera clara, accesible y adaptable a distintos dispositivos.',
    image: '/projects/proyecto_4.png',
    tags: ['HTML', 'CSS', 'UI/UX'],
    link: '',
  },
  {
    id: 5,
    title: 'Portafolio de software (v1)',
    shortDescription: 'Primera versión',
    fullDescription: 'Primera iteración de mi portafolio como estudiante de desarrollo de software. Conservarlo me permite mostrar mi evolución en diseño de interfaces, maquetación y estructura de código en comparación con mi versión actual.',
    image: '/projects/proyecto_5.png',
    tags: ['HTML', 'CSS', 'JavaScript'],
    link: '',
  },
  {
    id: 6,
    title: 'Nexos Digitales',
    shortDescription: 'Agencia de desarrollo web',
    fullDescription: 'Proyecto de sitio web para una iniciativa de desarrollo web. Fue mi primer despliegue vinculado a un dominio propio, donde practiqué publicación en producción, estructura visual y optimización básica para la web.',
    image: '/projects/proyecto_6.png',
    tags: ['HTML', 'CSS', 'Despliegue Web'],
    link: '',
  },
];

  //projectoDestacadp
  selectedProject = signal<Project>(this.projects[0]);

  selectProject(project: Project) {
    this.selectedProject.set(project);
  }
}
