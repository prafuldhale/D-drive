import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CreateProductBacklogComponent } from './create-product-backlog/create-product-backlog.component';
import { HomeComponent } from './home/home.component';
import { UseStoryReportComponentComponent } from './use-story-report-component/use-story-report-component.component';
import { UserStoriesListComponentComponent } from './user-stories-list-component/user-stories-list-component.component';
import { UserStoryDetailsComponentComponent } from './user-story-details-component/user-story-details-component.component';
import { AddnewuserstoriesComponent } from './addnewuserstories/addnewuserstories.component';

const routes: Routes = [
  { path: "", redirectTo: "/home", pathMatch: "full" }, 
  { path: "home", component: HomeComponent },
  { path: "addnewuserstories", component: AddnewuserstoriesComponent },
  { path: "create-product-backlog", component: CreateProductBacklogComponent },
  { path: "use-story-report-component", component: UseStoryReportComponentComponent },
  { path: "user-stories-list-component", component: UserStoriesListComponentComponent },
  { path: "user-story-details-component", component: UserStoryDetailsComponentComponent }
];
@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
