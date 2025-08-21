import { Component, OnInit } from '@angular/core';
import { Ipost } from '../../model/post';
import { PostserviceService } from '../../service/postservice.service';

@Component({
  selector: 'app-postdashboard',
  templateUrl: './postdashboard.component.html',
  styleUrls: ['./postdashboard.component.scss']
})
export class PostdashboardComponent implements OnInit {
   postArr:Array<Ipost>=[]
  constructor(
    private _postservice:PostserviceService
  ) { }

  ngOnInit(): void {
  this.getAllpost()
  }

  getAllpost(){
    this._postservice.fetchAllPost()
       .subscribe({
        next:data=>{
          let arr:Array<Ipost>=[];
         
          for(const key in data){
            arr.unshift({...data[key], id:key})
          }
          console.log(arr)
          this.postArr=arr;
        },
        error:err=>{
           console.log(err)
        }
       })
  }
}
