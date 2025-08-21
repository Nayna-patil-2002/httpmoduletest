import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Ipost } from '../../model/post';
import { PostserviceService } from '../../service/postservice.service';
import { SnackbarService } from '../../service/snackbar.service';

@Component({
  selector: 'app-postdetails',
  templateUrl: './postdetails.component.html',
  styleUrls: ['./postdetails.component.scss']
})
export class PostdetailsComponent implements OnInit {
  postId!:string
  postObjarr!:Ipost
  constructor(
    private _routes:ActivatedRoute,
    private _postService:PostserviceService,
    private _sanackbar : SnackbarService,
    private _router:Router
  ) { }

  ngOnInit(): void {
    
    this.postId=this._routes.snapshot.paramMap.get('postId')!

    this._postService.getPostDetails(this.postId)
      .subscribe({
        next:post=>{
          this.postObjarr=post
          console.log(post)
        },
        error:err=>{
          console.log(err)
        }
      })

  }


  onRemove(){
    let getConfirm=confirm('Are you sure you want to remove this post?')
    if(getConfirm){
      this._postService.removePost(this.postId)
         .subscribe({
          next:res=>{
            console.log(res)
            this._router.navigate(['/posts'])
            this._sanackbar.openSnackbar(`This post with id ${this.postId} removed succesfully`)
          },
          error:err=>{
            console.log(err)
          }
         })
    }
  }
 

}
