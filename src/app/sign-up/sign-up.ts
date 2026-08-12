import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Auth } from '../services/AuthSevice/auth';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { log } from 'firebase/firestore/pipelines';

@Component({
  selector: 'app-sign-up',
  imports: [ RouterLink, ReactiveFormsModule],
  templateUrl: './sign-up.html',
  styleUrl: './sign-up.css',
})
export class SignUp {
  private auth = inject(Auth);

  signUPForm = new FormGroup({
    name: new FormControl(),
    email: new FormControl(),
    department: new FormControl(),
    password: new FormControl()

  })
  signEmail(){
    // this.auth.signEmail(email, passoword)
    // console.log(this.signUPForm.value);

    this.auth.signEmail(this.signUPForm.value.email, this.signUPForm.value.password);
    
  }

}
