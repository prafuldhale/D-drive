import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-user-story-details-component',
  templateUrl: './user-story-details-component.component.html',
  styleUrls: ['./user-story-details-component.component.css']
})
export class UserStoryDetailsComponentComponent implements OnInit {
  userStory: any;

  constructor(private router: Router, private activatedRoute: ActivatedRoute, private http: HttpClient) {}

  ngOnInit() {
    this.activatedRoute.queryParams.subscribe(params => {
      this.userStory = JSON.parse(params['story']);
      console.log(this.userStory);
    });
  }

  statuses: string[] = ['New', 'Planning', 'Coding', 'Testing', 'Done'];
  currentStatusIndex: number = 0;

  updateStatus() {
    this.currentStatusIndex++;
    if (this.currentStatusIndex >= this.statuses.length) {
      this.currentStatusIndex = 0;
    }
    this.userStory.status = this.statuses[this.currentStatusIndex];
    console.log(this.userStory.id + this.userStory.status); 

    const confirmation = window.confirm('Are you sure you want to update the status?');
    if (!confirmation) {
      return; 
    }
    const url = 'http://localhost:8080/api/projectbacklog/updatestory';
    const requestBody = {
      userStoryId: this.userStory.id,
      newStatus: this.userStory.status
    };

    const httpOptions = {
      headers: new HttpHeaders({
        'Content-Type': 'application/json'
      })
    };

    this.http.put(url, requestBody, httpOptions).subscribe(
      (response) => {
        console.log('Status updated successfully:', response);
        alert('Status updated successfully');
      },
      (error) => {
        console.error('Error updating status:', error);
        alert('Error updating status');
      }
    );
    
    this.router.navigate(["/home"]);


  }
}
