import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-doctors',
  imports: [CommonModule, RouterModule],
  standalone: true,
  templateUrl: './doctors.component.html',
  styleUrls: ['./doctors.component.css']
})
export class DoctorsComponent {
  doctors = [
    {
      name: 'Dr. Ayesha Rauf',
      specialty: 'Cardiologist',
      image: 'assets/img/imgi.png',
      experience: 10,
      description: 'Specialist in heart diseases, ECG, angiography, and preventive cardiology.'
    },
    {
      name: 'Dr. Kamran Malik',
      specialty: 'Orthopedic Surgeon',
      image: 'assets/img/img9.png',
      experience: 8,
      description: 'Focused on joint replacements, fractures, and sports medicine.'
    },
    {
      name: 'Dr. Saba Anwar',
      specialty: 'Dermatologist',
      image: 'assets/img/imgii.png',
      experience: 12,
      description: 'Expert in cosmetic treatments, laser therapy, and skin rejuvenation.'
    },
    {
      name: 'Dr. Faizan Ahmed',
      specialty: 'Neurologist',
      image: 'assets/img/imgb2.png',
      experience: 15,
      description: 'Renowned neurologist with a focus on stroke, epilepsy, and migraine treatment.'
    }
  ];
}
