import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-reports',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './reports.component.html',
  styleUrl: './reports.component.css'
})
export class ReportsComponent {
  reportsSummary = [
    { icon: 'bi-graph-up-arrow', title: 'Monthly Visits', value: '12,345' },
    { icon: 'bi-person-lines-fill', title: 'New Patients', value: '3,200' },
    { icon: 'bi-currency-exchange', title: 'Revenue', value: 'PKR 1,250,000' },
    { icon: 'bi-journal-text', title: 'Reports Generated', value: 920 }
  ];

  reportTypes = [
    {
      title: 'Patient Summary Report',
      description: 'Complete patient demographics, medical history, and treatment timeline.',
      image: 'assets/img/summary.png'
    },
    {
      title: 'Billing Report',
      description: 'Detailed breakdown of income, pending bills, and payment statuses.',
      image: 'assets/img/bili.png'
    },
    {
      title: 'Doctor Activity Report',
      description: 'Track appointments, prescriptions issued, and time spent per patient.',
      image: 'assets/img/doctoractivity.png'
    },
    {
      title: 'Department-wise Report',
      description: 'Compare metrics between departments like Cardiology, Orthopedics, etc.',
      image: 'assets/img/department.png'
    }
  ];


  generateReport(reportTitle: string): void {
    alert(`✅ Generating: ${reportTitle}`);
  }

  customReportAlert(): void {
    alert('📩 Redirecting to custom report request form...');
  }

}
