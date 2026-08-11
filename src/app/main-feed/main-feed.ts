import { Component } from '@angular/core';
import { SideBar } from "../side-bar/side-bar";
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-main-feed',
  imports: [SideBar, RouterLink],
  templateUrl: './main-feed.html',
  styleUrl: './main-feed.css',
})
export class MainFeed {}
