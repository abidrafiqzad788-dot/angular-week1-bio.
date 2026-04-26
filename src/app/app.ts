import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FooterComponent } from './components/footer/footer';
import { NavbarComponent } from './components/navbar/navbar';
import { ContactComponent } from './pages/contact/contact';
import { HomeComponent } from './pages/home/home';
import { SkillsComponent } from './pages/skills/skills';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    NavbarComponent,
    FooterComponent,
    HomeComponent,
    SkillsComponent,
    ContactComponent,
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  currentPage: string = 'home';

  navigateTo(pageName: string): void {
    this.currentPage = pageName;
  }
}
