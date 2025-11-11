import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-billing',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './billing.component.html',
  styleUrls: ['./billing.component.css']
})
export class BillingComponent {
  invoices = [
    {
      id: 'INV-1001',
      patient: 'Ayesha Malik',
      date: '2025-07-01',
      amount: 5000,
      status: 'Paid'
    },
    {
      id: 'INV-1002',
      patient: 'Ahmed Raza',
      date: '2025-07-02',
      amount: 3200,
      status: 'Pending'
    },
    {
      id: 'INV-1003',
      patient: 'Sara Imran',
      date: '2025-07-03',
      amount: 4500,
      status: 'Paid'
    },
    {
      id: 'INV-1004',
      patient: 'Usman Khalid',
      date: '2025-07-03',
      amount: 2500,
      status: 'Paid'
    },

    {
      id: 'INV-1005',
      patient: 'Zainab Tariq',
      date: '2025-07-04',
      amount: 6700,
      status: 'Pending'
    },
    {
      id: 'INV-1006',
      patient: 'Faisal Nadeem',
      date: '2025-07-05',
      amount: 3900,
      status: 'Paid'
    },
    {
      id: 'INV-1007',
      patient: 'Maha Shah',
      date: '2025-07-05',
      amount: 5800,
      status: 'Paid'
    },
    {
      id: 'INV-1008',
      patient: 'Hamza Ali',
      date: '2025-07-06',
      amount: 3100,
      status: 'Pending'
    },
    {
      id: 'INV-1009',
      patient: 'Nimra Yousaf',
      date: '2025-07-07',
      amount: 4200,
      status: 'Paid'
    },
    {
      id: 'INV-1010',
      patient: 'Bilal Awan',
      date: '2025-07-07',
      amount: 2750,
      status: 'Pending'
    },
    {
      id: 'INV-1011',
      patient: 'Aqsa Farooq',
      date: '2025-07-08',
      amount: 3600,
      status: 'Paid'
    },
    {
      id: 'INV-1012',
      patient: 'Tariq Jameel',
      date: '2025-07-09',
      amount: 6100,
      status: 'Pending'
    },
    {
      id: 'INV-1013',
      patient: 'Sana Mir',
      date: '2025-07-10',
      amount: 7200,
      status: 'Paid'
    },
    {
      id: 'INV-1014',
      patient: 'Kashif Bhatti',
      date: '2025-07-10',
      amount: 5300,
      status: 'Pending'
    },
    {
      id: 'INV-1015',
      patient: 'Hira Saeed',
      date: '2025-07-11',
      amount: 4800,
      status: 'Paid'
    }
  ];



  billingStats = [
    { icon: 'bi-cash-stack', title: 'Total Invoices', value: 158 },
    { icon: 'bi-credit-card', title: 'Total Payments', value: 'PKR 455,800' },
    { icon: 'bi-exclamation-circle', title: 'Pending Bills', value: 9 },
    { icon: 'bi-graph-up-arrow', title: 'Monthly Revenue', value: 'PKR 125,400' },
    { icon: 'bi-wallet2', title: 'Average Bill Size', value: 'PKR 5,200' },
    { icon: 'bi-calendar2-check', title: 'Bills This Week', value: 42 },
    { icon: 'bi-people', title: 'Billed Patients', value: 134 },
    { icon: 'bi-receipt', title: 'Auto-Generated Invoices', value: 96 },
  ];

}
