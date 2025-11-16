import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';

@Component({
  selector: 'app-use-story-report-component',
  templateUrl: './use-story-report-component.component.html',
  styleUrls: ['./use-story-report-component.component.css']
})
export class UseStoryReportComponentComponent {
  projectCode: any;
  reportData: any[] = [];

  constructor(private http: HttpClient) { }

  showReport() {
    const url = `http://localhost:8080/api/projectbacklog/reports/`+this.projectCode;
    console.log(url);
    
    this.http.get<any[]>(url).subscribe(
      (data) => {
        this.reportData = data;
        if (Array.isArray(this.reportData) && this.reportData.length === 0) {
          alert("No Such Project");
        }
        console.log(this.reportData);
        
      },
      (error) => {
        console.error('Error fetching report data:', error);
      }
    );
  }
  
}
