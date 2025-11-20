import { Component } from '@angular/core';
import { DataService } from '../../service/data/data.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-main',
  standalone: true,
  imports: [],
  templateUrl: './main.component.html',
  styleUrl: './main.component.scss'
})
export class MainComponent {
constructor(private data:DataService,private route:Router){
 this.data.GetAllSates().subscribe(res => {
    console.log("Main:", res);
  });

  setTimeout(() => {
    this.route.navigate(['parent']);
  }, 4000);
}
}
