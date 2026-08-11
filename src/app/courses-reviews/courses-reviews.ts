import { Component } from '@angular/core';
import { SideBar } from "../side-bar/side-bar";
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-courses-reviews',
  imports: [SideBar, RouterLink],
  templateUrl: './courses-reviews.html',
  styleUrl: './courses-reviews.css',
})
export class CoursesReviews {}
