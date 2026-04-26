import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ProjectCardComponent } from '../../components/project-card/project-card';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, ProjectCardComponent],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class HomeComponent {
  name: string = 'Abid Rafiqzad';
  title: string = 'Aspiring Frontend Developer and Digital Professional';
  bio: string =
    'I enjoy building clean, user-friendly web experiences and turning ideas into organized digital products. This Week 1 project highlights my profile, technical foundation, and contact workflow using Angular data binding.';
  profileImage: string = '/abid-profile.svg';
  highlights: string[] = [
    'Focused on responsive user interfaces and accessible layouts.',
    'Comfortable learning modern frontend workflows with Angular and SCSS.',
    'Committed to writing organized, maintainable code as my projects grow.',
  ];
  projects = [
    {
      title: 'Student Profile Dashboard',
      summary:
        'A dashboard concept for tracking coursework, attendance, and weekly goals with a clean card-based interface.',
      tech: 'Angular | SCSS | TypeScript',
    },
    {
      title: 'Portfolio Landing Page',
      summary:
        'A personal web page layout designed to introduce my background, strengths, and featured work in one polished experience.',
      tech: 'HTML | SCSS | Responsive Design',
    },
    {
      title: 'Contact Workflow Mockup',
      summary:
        'A structured communication form that captures user details clearly and reinforces form validation best practices.',
      tech: 'Angular Forms | UI Patterns',
    },
  ];
}
