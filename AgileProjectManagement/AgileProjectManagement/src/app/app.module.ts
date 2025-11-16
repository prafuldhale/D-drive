import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { CreateProductBacklogComponent } from './create-product-backlog/create-product-backlog.component';
import { UserStoriesListComponentComponent } from './user-stories-list-component/user-stories-list-component.component';
import { UserStoryDetailsComponentComponent } from './user-story-details-component/user-story-details-component.component';
import { UseStoryReportComponentComponent } from './use-story-report-component/use-story-report-component.component';
import { HomeComponent } from './home/home.component';
import { AddnewuserstoriesComponent } from './addnewuserstories/addnewuserstories.component';
import { SharedDataService } from './shared-data.service';
import { HttpClientModule } from '@angular/common/http';
import { UserStoryPopupComponentComponent } from './user-story-popup-component/user-story-popup-component.component';
import { MatDialogModule } from '@angular/material/dialog';

@NgModule({
  declarations: [
    AppComponent,
    CreateProductBacklogComponent,
    UserStoriesListComponentComponent,
    UserStoryDetailsComponentComponent,
    UseStoryReportComponentComponent,
    HomeComponent,
    AddnewuserstoriesComponent,
    UserStoryPopupComponentComponent
  ],
  imports: [
    BrowserModule,
    FormsModule,
    ReactiveFormsModule,
    AppRoutingModule,
    HttpClientModule,
    MatDialogModule
  ],
  providers: [SharedDataService],
  bootstrap: [AppComponent]
})
export class AppModule { }
