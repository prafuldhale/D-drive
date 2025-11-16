import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-user-stories-list-component',
  templateUrl: './user-stories-list-component.component.html',
  styleUrls: ['./user-stories-list-component.component.css']
})
export class UserStoriesListComponentComponent {
  response: any;
  selectedStory: any;
  showPopup: boolean = false;
  inputText : any;
  isVisible = false;
  
  constructor(private http: HttpClient, private router: Router) { }

  submitForm(inputText: string) {
    if(inputText == null){
      return;
    }
    this.isVisible = true;
    const url = 'http://localhost:8080/api/projectbacklog/userstories/' + inputText;
    this.http.get(url).subscribe(
      (response) => {
        this.response = response;
        if (Array.isArray(this.response) && this.response.length === 0) {
          alert("Invalid developer id or Stories not assigned to " + inputText);
          this.isVisible = false;
        }
      },
      (error) => {
        console.error(error);
      }
    );
  }
  showDetails(story: any) {
    this.router.navigate(['/user-story-details-component'], { queryParams: { story: JSON.stringify(story) } });
  }
}
