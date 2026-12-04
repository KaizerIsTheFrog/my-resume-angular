import { Component } from '@angular/core';

interface Hobby {
  icon: string;
  name: string;
  description: string;
}

@Component({
  selector: 'app-hobbies',
  imports: [],
  templateUrl: './hobbies.html',
  styleUrl: './hobbies.css',
})
export class Hobbies {
  protected readonly hobbies: Hobby[] = [
    { icon: '💻', name: 'Coding', description: 'Building small side projects and learning new frameworks.' },
    { icon: '🎮', name: 'Gaming', description: 'Playing and modding games with friends.' },
    { icon: '📚', name: 'Reading', description: 'Reading tech blogs and books about software engineering.' },
  ];
}
