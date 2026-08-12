import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideAppInitializer } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';


import { environment } from '../environments/environment';
import { initializeApp } from 'firebase/app';



export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes), 
    provideAppInitializer(()=>{
      initializeApp(environment.firebaseConfig)
    })
  ]
};
