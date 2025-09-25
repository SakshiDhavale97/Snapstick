import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {


  url = "http://localhost:9595/addUser";

  constructor(public http: HttpClient) { }


  register(data: any) {
    console.log(data.value);

    const username = data.value.fullName;
    const password = data.value.password;
    const email = data.value.email;

    // console.log(`Username: ${username}, Password: ${password}, Email: ${email}`);

    /*
    {
    "fullName":"abcd",
    "email":"vdv@fj.com",
    "password":"123"
}
    */

    let user = {
      fullName: username,
      email: email,
      password: password
    }

    this.http.post(this.url, user).subscribe(
      {
        next: (res) => {
          console.log(res);
          alert("Registration Successful");
        }
      }
    );
  }


}
