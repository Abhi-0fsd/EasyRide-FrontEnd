import { Component, OnInit } from '@angular/core';
import { DashboardDto } from '../../../models/dashboard.model';
import { DashboardService } from '../../../services/dashboard.service';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CurrencyPipe],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent implements OnInit {


  constructor(private dashboardService:DashboardService){}

  ngOnInit(): void {
    
    this.loadData();
  }

  dashboardData:DashboardDto={totalSales:0,totalCustomer:0,totalOrders:0,totalProduct:0}


   loadData()
  {
     this.dashboardService.getSummary().subscribe(responseData=>{
      this.dashboardData=responseData;
     });
  }

}
