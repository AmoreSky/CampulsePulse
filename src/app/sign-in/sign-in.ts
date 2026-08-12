import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Auth } from '../services/AuthSevice/auth';

@Component({
  selector: 'app-sign-in',
  imports: [RouterLink],
  templateUrl: './sign-in.html',
  styleUrl: './sign-in.css',
})
export class SignIn {
  private auth = inject(Auth);

  signGoogle(){
    this.auth.signGoogle()
  }
}
