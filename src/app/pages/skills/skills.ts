import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './skills.html',
  styleUrl: './skills.scss',
})
export class SkillsComponent {
  name: string = 'Abid Rafiqzad';
  professionalTitle: string = 'Frontend Learner with a Growing Full-Stack Mindset';
  bio: string =
    'These are the tools and competencies I am currently strengthening as I build real projects and improve my digital workflow.';
  skills: string[] = [
    'Angular Fundamentals',
    'TypeScript',
    'JavaScript ES6+',
    'HTML5',
    'SCSS and Responsive Layouts',
    'Component-Based Architecture',
    'Data Binding',
    'Forms and Validation',
    'Git and GitHub',
    'Problem Solving',
    'UI Organization',
    'Continuous Learning',
  ];
}
