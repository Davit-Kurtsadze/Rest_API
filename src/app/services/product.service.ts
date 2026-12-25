import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  private apiUrl = 'https://fakestoreapi.com/products';

  constructor(private http: HttpClient) {}

  getProducts() {
    return this.http.get<any[]>(this.apiUrl).pipe(
      catchError(this.handleError)
    );  
  }

  private handleError(error: HttpErrorResponse) {

    if (error.status === 0) { 
      // Network error
      console.error('Network error:', error); 
    } else {
      console.error(
        `API returned error → Status: ${error.status}, Message: ${error.message}`
      );
    }

    return throwError(() => 'მოხდა შეცდომა, სცადეთ მოგვიანებით.');
  }
}


