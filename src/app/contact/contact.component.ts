import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css'
})
export class ContactComponent {

  contact = {
    name: '',
    email: '',
    subject: '',
    message: ''
  };

  submitForm() {
    console.log(this.contact);
    alert('Thank you! Your message has been sent successfully.');

    this.contact = {
      name: '',
      email: '',
      subject: '',
      message: ''
    };
  }

}