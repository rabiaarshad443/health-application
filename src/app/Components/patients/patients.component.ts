import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-patients',
  imports: [CommonModule, RouterModule],
  standalone: true,

  templateUrl: './patients.component.html',
  styleUrl: './patients.component.css'
})
export class PatientsComponent {
  services = [
    {
      image: 'assets/img/regi.png',
      title: 'Registration',
      description: 'Quick and paperless patient registration process.'
    },
    {
      image: 'assets/img/appointm.png',
      title: 'Appointment',
      description: 'Book appointments with preferred doctors online or onsite.'
    },
    {
      image: 'assets/img/record.png',
      title: 'Medical Records',
      description: 'Access your reports, history, and prescriptions anytime.'
    },
    {
      image: 'assets/img/bill.png',
      title: 'Billing',
      description: 'Transparent billing for consultations, labs, and pharmacy.'
    }
  ];

  patientSteps = [
    'Register at reception or online',
    'Book your consultation',
    'Meet your doctor',
    'Receive diagnosis and reports',
    'Make payments and collect prescriptions'
  ];
  patientStats = [
    { icon: 'bi-emoji-smile', number: 12000, label: 'Happy Patients' },
    { icon: 'bi-person-check', number: 3000, label: 'Appointments Booked' },
    { icon: 'bi-shield-check', number: 100, label: 'Trusted Clinics' },
    { icon: 'bi-clock-history', number: 24, label: 'Hour Support' }
  ];

  patientManagement = [
    {
      image: 'assets/img/reception.webp',
      title: 'Friendly Reception',
      description: 'Our front desk welcomes every patient with warmth and efficiency to start their care journey smoothly.'
    },
    {
      image: 'assets/img/regis.jpg',
      title: 'Fast Registration',
      description: 'Easy and quick registration ensures you spend less time waiting and more time receiving care.'
    },
    {
      image: 'assets/img/comfor.jpg',
      title: 'Comfortable Rooms',
      description: 'Well-equipped, hygienic patient rooms designed for healing and rest.'
    },
    {
      image: 'assets/img/mon.jpg',
      title: 'Real-Time Monitoring',
      description: 'Continuous patient monitoring with smart devices for better health outcomes.'
    }
  ];
}
