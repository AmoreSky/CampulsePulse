import { inject, Service } from '@angular/core';
import { getAuth, GoogleAuthProvider, signInWithPopup, createUserWithEmailAndPassword } from 'firebase/auth';
import { log } from 'firebase/firestore/pipelines';


@Service()
export class Auth {
    private auth = getAuth();
    private provider = new GoogleAuthProvider();
    private email: any;
    private password: any;

    signGoogle() {
        signInWithPopup(this.auth, this.provider)
            .then((result) => {
                // The signed-in user info.
                const user = result.user;
                // IdP data available using getAdditionalUserInfo(result)
                // ...
            }).catch((error) => {
                // Handle Errors here.
                const errorCode = error.code;
                const errorMessage = error.message;
            });
    }
    signEmail(email: any, password: any) {
        createUserWithEmailAndPassword(this.auth, this.email, this.password)
            .then((userCredential) => {
                // Signed up 
                const user = userCredential.user;
                console.log(user);

                // ...
            })
            .catch((error) => {
                const errorCode = error.code;
                const errorMessage = error.message;
                // ..
                if (error.code === 'auth/email-already-in-use') {
                    console.log('This email is already registered.');
                } else if (error.code === 'auth/weak-password') {
                    console.log('Password should be at least 6 characters.');
                } else if (error.code === 'auth/operation-not-allowed') {
                    console.log('Email/Password auth is not enabled in Firebase Console.');
                }

            });
    }

}
