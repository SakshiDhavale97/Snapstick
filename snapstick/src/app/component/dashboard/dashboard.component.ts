import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent {



  constructor() {
    console.log('Dashboard component initialized');
  }

  loadDashboardData() {
    console.log('Loading dashboard data...');
  }
  ngOnInit() {
    this.loadDashboardData();
  }
  ngOnDestroy() {
    console.log('Dashboard component destroyed');
  }



}
