import { Routes } from '@angular/router';
import { MainFeed } from './main-feed/main-feed';
import { CoursesReviews } from './courses-reviews/courses-reviews';
import { CourseFeedback } from './course-feedback/course-feedback';
import { LandingPage } from './landing-page/landing-page';
import { SignIn } from './sign-in/sign-in';
import { SignUp } from './sign-up/sign-up';

export const routes: Routes = [
  {path:'', component: LandingPage},
  {path:'sign-in', component: SignIn},
  {path:'sign-up', component: SignUp},
  {path:'course&reviwes', component: CoursesReviews},
  {path:'feedback', component: CourseFeedback},

];
