import { validateHorizontalPosition } from '@angular/cdk/overlay';
import { Injectable } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';

@Injectable({
  providedIn: 'root'
})
export class SnackbarService {

  constructor(
    private _sanckbar:MatSnackBar
  ) { }

  openSnackbar(msg:string){
    this._sanckbar.open(msg, "close", {
     horizontalPosition:"left",
     verticalPosition:"top",
     duration:3000
    })
  }
}
