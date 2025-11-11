import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css']
})
export class ContactComponent {
  appointmentTypes: string[] = [
    'Book Appointment with General Physician',
    'Book Appointment with Specialist',
    'Online Consultation',
    'Emergency Appointment',
    'Follow-up Visit',
    'Home Visit Request',
    'Telemedicine Appointment',
    'Lab Test Booking',
    'Health Record Access'
  ];

  appointmentData = {
    name: '',
    phone: '',
    email: '',
    type: ''
  };

  onBookAppointment(): void {
    alert('✅ Appointment Booked Successfully!');
    // Optional: Reset form
    this.appointmentData = {
      name: '',
      phone: '',
      email: '',
      type: ''
    };
  }
}
