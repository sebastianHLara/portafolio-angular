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
      id:1,
      title:'Cafetería Fusilli ' ,
      shortDescription:'Restaurante y cafetería',
      fullDescription:'Fusilli es un restaurante que busca inovar su comunicación por medio de un sitio web. En esta página utilicé <span>Java Script</span> para alterar la "velocidad de desplazamiento de lows elemenots del Hero.',
      image:'/projects/proyecto_1.png',
      tags: ['', ''],
      link: '',
    },
    {
      id:2,
      title:'Trace App' ,
      shortDescription: 'Landing page',
      fullDescription: 'Esta landing page es una ejemplo de proyeto. Pensada con un diseño moderno para una aplicación movil, integrá funciones y variables con Java Scrip para simular un hook o un signal que hae la página dinámica. ',
      image: '/projects/proyecto_2.png',
      tags: ['', ''],
      link: '',
    },
    {
      id:3,
      title:'Portafolio personal' ,
      shortDescription: 'PPortafolio creativo',
      fullDescription: 'Este portafolio puede ser utilizado para cualquier persona que busque promocionar sus sercicios como profesional. Por ejemplo, se ha vuelto un estandar para el personal médico profesional tener un portafolio privado.',
      image: '/projects/proyecto_3.1.png',
      tags: ['', ''],
      link: '',
    },
    {
      id:4,
      title:'Centro Integral Pedro Páramo' ,
      shortDescription: 'Centro de desarrollo integral',
      fullDescription: 'Esta es una página profesional para escuelas. A día de hoy cualquier insitución educativa demuestra su seriedad y profesionalidad haciendo uso de los principales medios de comunicación del siglo XXI. ',
      image: '/projects/proyecto_4.png',
      tags: ['', ''],
      link: '',
    },
    {
      id:5,
      title:'Portafolio de software' ,
      shortDescription: 'Portafolio de software',
      fullDescription: 'Esta fue la primer versión de mi portafolio. A día de hoy me parece un diseño basantante feo. Pero verla me recuerda que el la práctica permite el desarrollo de cualqueir habilidad en cualquier aspecto.',
      image: '/projects/proyecto_5.png',
      tags: ['', ''],
      link: '',
    },
    {
      id:6,
      title:'Nexos Digitales' ,
      shortDescription: 'Agencia de desarrollo web',
      fullDescription: 'Esta web tenía el propósito de promocionar mis servicios como desarrollador. Fue la primer página que vincule a un domino real. Me sirvió para mejorar mis habilidades y con ella estuve un tiempo buscnado clientes.',
      image: '/projects/proyecto_6.png',
      tags: ['', ''],
      link: '',
    },
  ];

  //projectoDestacadp
  selectedProject = signal<Project>(this.projects[0]);

  selectProject(project: Project) {
    this.selectedProject.set(project);
  }
}
