import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Hobbies } from './pages/hobbies/hobbies';
import { Contact } from './pages/contact/contact';

export const routes: Routes = [
  { path: '', component: Home, title: 'Home | My Resume' },
  { path: 'hobbies', component: Hobbies, title: 'Hobbies | My Resume' },
  { path: 'contact', component: Contact, title: 'Contact | My Resume' },
  { path: '**', redirectTo: '' } // unknown path → Home
];
