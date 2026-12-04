import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  protected readonly skills = [
    'Java & Spring Boot',
    'TypeScript & Angular',
    'HTML & CSS',
    'PostgreSQL',
    'Git & GitHub',
  ];
}
