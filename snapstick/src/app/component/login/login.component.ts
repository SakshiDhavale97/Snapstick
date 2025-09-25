import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {


  login(data: any) {
    const username = data.value.username;
    const password = data.value.password;

    console.log(`Username: ${username}, Password: ${password}`);


  }


}



