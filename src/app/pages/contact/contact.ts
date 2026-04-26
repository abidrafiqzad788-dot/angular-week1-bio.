import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class ContactComponent {
  fullName: string = '';
  email: string = '';
  message: string = '';
  submitted: boolean = false;

  get isFormInvalid(): boolean {
    return !this.fullName.trim() || !this.email.trim() || !this.message.trim();
  }

  submitForm(): void {
    if (this.isFormInvalid) {
      return;
    }

    this.submitted = true;
  }
}
