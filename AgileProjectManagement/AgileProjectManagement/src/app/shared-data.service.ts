import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SharedDataService {
  private userStoryData: any;
  private userStoryyData: any[] = [];
  

  setUserStoriesyData(data: any) {
    this.userStoryyData.push(...data);
  }

  getUserStoriesyData() {
    return this.userStoryyData;
  }

  setUserStoriesData(data: any){
    this.userStoryData = data;
  }
  getUserStoriesData(){
    return this.userStoryData;
  }
  constructor() { }
}
