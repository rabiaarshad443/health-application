import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

  declare var bootstrap: any;


@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})

export class HeaderComponent {


closeNavbar() {
  const navbarCollapse = document.querySelector('.navbar-collapse');
  if (navbarCollapse && navbarCollapse.classList.contains('show')) {
    new bootstrap.Collapse(navbarCollapse).hide();
  }
}

 }
