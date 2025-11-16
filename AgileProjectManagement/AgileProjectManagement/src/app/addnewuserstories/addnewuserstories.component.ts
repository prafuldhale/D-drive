import { Component, OnInit } from '@angular/core';
import { ActivatedRouteSnapshot, Router, RouterStateSnapshot } from '@angular/router';
import { SharedDataService } from '../shared-data.service';
import { FormBuilder, Validators } from '@angular/forms';

@Component({
  selector: 'app-addnewuserstories',
  templateUrl: './addnewuserstories.component.html',
  styleUrls: ['./addnewuserstories.component.css']
})
export class AddnewuserstoriesComponent implements OnInit{
  userStoryData: any = {};
  minDate!: string;
  oldStoryData : any = [];
  today:String;
  userStoryForm: any;
  isFormSubmitted = false;

 constructor(private router: Router, private sharedData: SharedDataService, private formBuilder: FormBuilder){
    const date = new Date();
    this.today = date.toISOString().split('T')[0];
    this.minDate = new Date().toISOString().split('T')[0];
 }
  ngOnInit(): void {
    this.userStoryData = this.sharedData.getUserStoriesData();
    console.log(this.userStoryData);    
    this.oldStoryData = this.sharedData.getUserStoriesyData();
  }
  


  onSubmit() {
    console.log("Pressed");
    console.log(this.oldStoryData);
    this.sharedData.setUserStoriesData(this.userStoryData);
    this.sharedData.setUserStoriesyData([this.userStoryData]);
    this.isFormSubmitted = true;

    if (this.isFormValid()) {
      // Handle form submission
      console.log('Submitted data:', this.userStoryData);
    } else {
      console.log('Form is not valid. Please fill in all required fields.');
    }
    this.router.navigate(['/create-product-backlog']);

  }
  isFieldInvalid(fieldName: string): boolean {
    if (this.isFormSubmitted) {
      const fieldValue = this.userStoryData[fieldName];

      if (fieldName === 'title') {
        return !fieldValue || fieldValue.length < 10;
      }

      if (fieldName === 'userStoriesDetail' || fieldName === 'acceptanceCriteria') {
        return !fieldValue || fieldValue.length < 50;
      }

      if (fieldName === 'priority' || fieldName === 'createdOnDate' || fieldName === 'status') {
        return !fieldValue;
      }

      if (fieldName === 'storyPoints') {
        return !fieldValue || fieldValue < 1 || fieldValue > 20;
      }
    }

    return false;
  }

  isFormValid(): boolean {
    for (const fieldName in this.userStoryData) {
      if (this.isFieldInvalid(fieldName)) {
        return false;
      }
    }

    return true;
  }
  
}
