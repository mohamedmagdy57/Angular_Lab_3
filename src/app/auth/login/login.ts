import { Component } from '@angular/core';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  user = { email: '', password: '' };

  onSubmit(form: any) {
    console.log(form.value);
  }
}
