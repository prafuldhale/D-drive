import { Component } from '@angular/core';
import { SharedDataService } from '../shared-data.service';
import { Router } from '@angular/router';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { UserStoryPopupComponentComponent } from '../user-story-popup-component/user-story-popup-component.component';
import { MatDialog } from '@angular/material/dialog';

@Component({
  selector: 'app-create-product-backlog',
  templateUrl: './create-product-backlog.component.html',
  styleUrls: ['./create-product-backlog.component.css']
})
export class CreateProductBacklogComponent {
  userStoryData: any = {};
  userStoryyData: any[] = [];
  today: string;
  isInputDisabled = false;
  minDate!: string;
  epicData = {
    projectCode: '',
    springId: '',
    name: '',
    createdOn: '',
    completedOn: '',
    status: ''
  };

  constructor(private sharedDataService: SharedDataService, private router: Router, private http: HttpClient,private dialog: MatDialog) {
    const date = new Date();
    this.today = date.toISOString().split('T')[0];
    this.minDate = new Date().toISOString().split('T')[0];
    console.log(this.today);
    this.epicData.createdOn = this.today;


  }


  ngOnInit() {
    // Retrieve the user data
    this.userStoryData = this.sharedDataService.getUserStoriesData();
    console.log(this.userStoryData);
    this.userStoryyData = this.sharedDataService.getUserStoriesyData();
    console.log(this.userStoryyData);

    if (this.userStoryData) {
      // If userStoryData is present, set the values and disable the input field
      this.epicData.projectCode = this.userStoryData.projectCode;
      this.epicData.springId = this.userStoryData.springId;
      this.epicData.name = this.userStoryData.name;
      this.epicData.createdOn = this.userStoryData.createdOn;
      this.epicData.completedOn = this.userStoryData.completedOn;
      this.epicData.status = this.userStoryData.status;
      this.isInputDisabled = true; // Disable the input field
    } else {
      // If userStoryData is not present, leave the input field as it is
      this.isInputDisabled = false; // Enable the input field
    }
  }

  addNewStory() {
    console.log("added");
    
        console.log(this.epicData);
    
    this.sharedDataService.setUserStoriesData(this.epicData);
    this.sharedDataService.setUserStoriesyData([this.userStoryyData]);
    this.router.navigate(['/addnewuserstories']);
  }

  onSubmit() {
    
  
    const requestData = {
      projetCode: this.epicData.projectCode,
      springId: this.epicData.springId,
      name: this.epicData.name,
      createdOnDate: this.epicData.createdOn,
      completedOnDate: this.epicData.completedOn,
      status: this.epicData.status,
      userStories: this.userStoryyData.slice(1).map((userStory, index) => {
        if (index !== 1) { // Exclude the second element (index 1)
          const modifiedUserStory = {
            title: userStory.title,
            userStoriesDetail: userStory.userStoriesDetail,
            acceptanceCriteria: userStory.acceptanceCriteria,
            priority: userStory.priority,
            createdOnDate: userStory.createdOnDate,
            doneOnDate: userStory.doneOnDate,
            assignedToDeveloperId: userStory.assignedToDeveloperId,
            storyPoints: userStory.storyPoints,
            status: userStory.status
          };
      
          return modifiedUserStory;
        } else {
          return null; // Return null for the excluded element
        }
      }).filter(userStory => userStory !== null)// Remove any null elements
      
    };
    console.log(JSON.stringify(requestData.userStories));
    
    if(this.userStoryyData.length < 1){
      alert("add at least 1 userstory");
      return;
    }
    
    
    // console.log(requestData.userStories[1]);
    const jsonRequestData = JSON.stringify(requestData);
    console.log(jsonRequestData);
    
    const headers = new HttpHeaders().set('Content-Type', 'application/json'); // Set the Content-Type header

  this.http.post('http://localhost:8080/epics/insertEpicswithStories', jsonRequestData, {headers})
     .subscribe(
      (response) => {
        console.log('API response:', response);
        alert("Epics and UserStories are added Successfully");
        // Handle the response as needed
      },
      (error) => {
        console.error('API error:', error);
        // Handle the error as needed
      }
    );
    

    this.userStoryData =  {};
    this.epicData =  {
      projectCode: '',
      springId: '',
      name: '',
      createdOn: '',
      completedOn: '',
      status: ''
    };
  
    this.userStoryyData = [];
    
  }

}


