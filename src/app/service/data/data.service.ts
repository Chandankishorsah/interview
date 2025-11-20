import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { switchMap, shareReplay } from 'rxjs';
import { BehaviorSubject } from 'rxjs/internal/BehaviorSubject';

@Injectable({
  providedIn: 'root'
})
export class DataService {
  private locationKey='elBhOGVHa3JvTHN5RlZKWDY3UEJ6eVNFUkM2ZzUzZzhBSDlUWFFGNQ==';
  private refresh$ = new BehaviorSubject<void>(undefined);

  // CACHE STREAM
  private states$ = this.refresh$.pipe(
    switchMap(() => 
      this.http.get(
        `https://api.countrystatecity.in/v1/countries/IN/states`,
        { headers: { 'X-CSCAPI-KEY': this.locationKey } }
      )
    ),
    shareReplay(1) // CACHE LAST RESPONSE
  );

  constructor(private http: HttpClient) {}

  // PUBLIC METHOD TO GET CACHED DATA
  GetAllSates() {
    return this.states$;
  }

  // REFRESH TRIGGER
  refresh() {
    this.refresh$.next();
  }
}
