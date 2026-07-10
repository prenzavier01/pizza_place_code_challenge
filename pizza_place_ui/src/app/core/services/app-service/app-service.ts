import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AppService {

  isLoading$ = new BehaviorSubject<boolean>(false);
  tableRowCount$ = new BehaviorSubject<number>(0);

  setLoading(isLoading: boolean) {
    this.isLoading$.next(isLoading);
  }

  getLoading(){
    return this.isLoading$.asObservable();
  }

  setRowCount(value: number){
    this.tableRowCount$.next(value);
  }

  getRowCount(){
    return this.tableRowCount$.asObservable();
  }
}
