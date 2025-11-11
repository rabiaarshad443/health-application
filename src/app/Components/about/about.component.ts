import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-about',
  imports: [CommonModule, RouterModule],
  standalone: true,

  templateUrl: './about.component.html',
  styleUrl: './about.component.css'
})
export class AboutComponent {

  missionVision = [
    {
      icon: '🎯',
      title: 'Our Vision',
      text: 'To empower healthcare providers with modern technology that enhances patient care, hospital efficiency, and data-driven decisions.'
    },
    {
      icon: '🧭',
      title: 'Our Mission',
      text: 'To provide a customizable, secure, and user-friendly platform for managing hospitals, clinics, and medical centers of all sizes.'
    }
  ];

  keyFeatures = [
    'Patient Record & History Management',
    'Appointment Scheduling with Notifications',
    'Billing & Invoicing System',
    'Inventory & Pharmacy Module',
    'Role-Based Access Control',
    'Real-time Reports & Analytics'
  ];
}
