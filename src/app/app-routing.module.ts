import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PostdashboardComponent } from './shared/component/postdashboard/postdashboard.component';
import { PostformComponent } from './shared/component/postform/postform.component';
import { PostdetailsComponent } from './shared/component/postdetails/postdetails.component';

const routes: Routes = [
   {
    path:"",
    component:PostdashboardComponent
   },
   {
    path:"posts",
    component:PostdashboardComponent
   },
   {
    path:"posts/addpost",
    component:PostformComponent
   },
   {
    path:"posts/:postId",
    component:PostdetailsComponent
   },
   {
    path:"posts/:postId/edit",
    component:PostformComponent
   },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
