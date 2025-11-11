import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';


@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],

  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {

  features = [
    {
      color: 'text-primary',
      title: 'Patient Management',
      description: 'Manage patient records, history, admissions, and follow-ups efficiently with centralized access.'
    },
    {
      color: 'text-success',
      title: 'Appointment Scheduling',
      description: 'Book, cancel, and manage appointments with automated notifications and real-time availability.'
    },
    {
      color: 'text-warning',
      title: 'Billing & Payments',
      description: 'Generate accurate invoices for consultations, treatments, and medicines with transparency and ease.'
    }
  ];


  images = [
    'assets/img/img1.jpg',
    'assets/img/img2.jpg',
    'assets/img/img3.avif'
  ];



  reasons = [
    {
      icon: 'bi bi-shield-lock',
      title: 'Secure & Reliable',
      description: 'We ensure your data is protected with enterprise-level encryption.'
    },
    {
      icon: 'bi bi-speedometer',
      title: 'Fast Performance',
      description: 'Lightning-fast response times for all operations and reports.'
    },
    {
      icon: 'bi bi-phone',
      title: 'Mobile Friendly',
      description: 'Access the system anytime, anywhere on any device.'
    },
    {
      icon: 'bi bi-headset',
      title: '24/7 Support',
      description: 'Dedicated support team available to assist you anytime.'
    }
  ];


  testimonials = [
    {
      title: " Pakistan's Best Medical Practice",
      feedback: `I would like to thank the InstaCare team for launching very useful 
      software for the dental and medical community. It's super easy and I love the customizations.`,
      stars: 5,
      name: "DR. HAROON ANWAR KHAN",
      role: "Dental Surgeon, Family Dental Clinic",
      image: 'assets/img/img7.png'
    },
    {
      title: "User Friendly & Smart Interface",
      feedback: `Very intuitive interface and tons of useful features. Regular updates and top-notch support. 100% recommended for every clinic and hospital setup!`,
      stars: 5,
      name: "DR. SARA AHAD SHABBIR",
      role: "Dental Surgeon, Al-Aziz Tooth Care, Lahore",
      image: 'assets/img/img8.png'
    }
  ];

}
