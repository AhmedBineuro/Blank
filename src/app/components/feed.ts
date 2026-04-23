import { Component } from "@angular/core";
import { RouterLink, RouterOutlet, RouterLinkActive } from "@angular/router";
import { CommonModule } from "@angular/common";
import { title } from "process";
@Component({
  selector: 'feed',
  imports: [RouterLink, CommonModule, RouterOutlet, RouterLinkActive],
  templateUrl: './feed.html',
  styleUrl: './feed.css'
})
export class Feed{
  feeds=[
    {path:"/feed/home",title:"Home",id:0},
    {path:"/feed/calculator",title:"Calculator",id:1},
    {path:"/feed/about",title:"About",id:2}
  ]
}