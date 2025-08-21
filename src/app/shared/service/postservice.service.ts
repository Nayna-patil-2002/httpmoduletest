import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment.prod';
import { Ipost } from '../model/post';

@Injectable({
  providedIn: 'root'
})
export class PostserviceService {
  
  BASE_URL : string =`${environment.POST_BASE_URL}`
  POST_URL : string=`${environment.POST_BASE_URL}/posts.json`
  constructor(
     private _http:HttpClient
  ) { }

  fetchAllPost():Observable<any>{
    return this._http.get<any>(this.POST_URL)
  }

  getPostDetails(id: string): Observable<Ipost> {
  const post_url = `${this.BASE_URL}/posts/${id}.json`;
  return this._http.get<Ipost>(post_url);
  }

  craetePost(post:Ipost):Observable<any>{
    return this._http.post(this.POST_URL, post)    
  }

  updatedPost(post:Ipost):Observable<any>{
    let Edit_URL=`${this.BASE_URL}/posts/${post.id}.json`
    return this._http.patch( Edit_URL, post)
  }

  removePost(id:string):Observable<any>{
    let remove_Url=`${this.BASE_URL}/posts/${id}.json`
    return this._http.delete(remove_Url)
  }
}
