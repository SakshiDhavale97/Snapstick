import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent {
  navbarTitle = 'MySite';
  navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'Contact', path: '/contact' }
  ];
  // loginForm = {
  //   username: '',
  //   password: ''
  // };
  // login(data: any) {
  //   console.log(data.value);
  //   const username = data.value.username;
  //   const password = data.value.password;
  //   console.log(`Username: ${username}, Password: ${password}`);
  // }

  // register(data: any) {
  //   console.log(data.value);
  //   const fullName = data.value.FullName;
  //   const email = data.value.Email;
  //   const password = data.value.password;
  //   console.log(`Full Name: ${fullName}, Email: ${email}, Password: ${password}`);
  // }

}


