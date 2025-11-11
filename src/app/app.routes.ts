import { Routes } from '@angular/router';
import { HomeComponent } from './Components/home/home.component';
import { AboutComponent } from './Components/about/about.component';
import { DoctorsComponent } from './Components/doctors/doctors.component';
import { PatientsComponent } from './Components/patients/patients.component';
import { BillingComponent } from './Components/billing/billing.component';
import { ReportsComponent } from './Components/reports/reports.component';
import { ContactComponent } from './Components/contact/contact.component';


export const routes: Routes = [
    { path: '', component: HomeComponent },
    { path: 'about', component: AboutComponent },
    { path: 'doctors', component: DoctorsComponent },
    { path: 'patients', component: PatientsComponent },
    { path: 'billing', component: BillingComponent },
    { path: 'reports', component: ReportsComponent },
    { path: 'contact', component: ContactComponent }

];
