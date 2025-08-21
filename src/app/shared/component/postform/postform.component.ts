import { Component, OnInit } from '@angular/core';
import { Ipost } from '../../model/post';
import { ActivatedRoute, Router } from '@angular/router';
import { PostserviceService } from '../../service/postservice.service';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { SnackbarService } from '../../service/snackbar.service';

@Component({
  selector: 'app-postform',
  templateUrl: './postform.component.html',
  styleUrls: ['./postform.component.scss']
})
export class PostformComponent implements OnInit {
   isInEditMOde:boolean=false;

   editId!:string;
   editObj!:Ipost;
   postForm!:FormGroup;
   userIdarr:Array<number>=[1,2,3,4,5]
  constructor(
    private _routes:ActivatedRoute,
    private _postservice: PostserviceService,
    private _router:Router,
    private _snackabar:SnackbarService
  ) { }

  ngOnInit(): void {
    
    this.createForm()
    this.getpatchvalue()
     
       
    
  }
  

   createForm(){
     this.postForm=new FormGroup({
       title:new FormControl(null, [Validators.required]),
       body:new FormControl(null, [Validators.required]),
       userId:new FormControl(null, [Validators.required]),
     })
   }


    getpatchvalue(){
    this.editId=this._routes.snapshot.paramMap.get('postId')!
     if(this.editId){
      this.isInEditMOde=true;

      this._postservice.getPostDetails(this.editId)
          .subscribe({
            next:data=>{
                 this.editObj=data;

                this.postForm.patchValue(data)
            }
           
          })
     }
   }

  onPostAdd(){
    if(this.postForm.valid){
      let postObj=this.postForm.value;
      this._postservice.craetePost(postObj)
       .subscribe({
        next:data=>{
          console.log(data)
           
          this._router.navigate(['/posts'])
          this._snackabar.openSnackbar(`The post with title ${postObj.title} is careted succesfuly.`)
         
        },
        error:err=>{
          console.log(err)
        }
       })
    }
  }


  onPostUpdate(){
        if(this.postForm.valid){
          let updatedObj:Ipost={...this.postForm.value, id:this.editId}
            console.log(updatedObj)
             this._postservice.updatedPost(updatedObj)
               .subscribe({
                next:res=>{
                   console.log(res)
                   this._router.navigate(['/posts'])
                   this.postForm.reset()
                   this._snackabar.openSnackbar(`The post with title ${updatedObj.title} is updated succesfuly.`)
                },
                error:err=>{
                  console.log(err)
                }
               })
        }
  }




}
