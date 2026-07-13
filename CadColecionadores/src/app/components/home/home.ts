import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { PrimeNGModules } from '../../shared/imports-primeNG';
@Component({
  selector: 'app-home',
  imports: [PrimeNGModules],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {

  constructor(private router: Router) { }

  goToColecionador() {
    this.router.navigate(['/colecionador'])
  }

  goToCarro() {
    this.router.navigate(['/carro'])
  }
}
