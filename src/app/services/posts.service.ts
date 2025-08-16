import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface PostResponse {
  hashtags: string[];
  captions: string[];
  message?: string;
}

@Injectable({
  providedIn: 'root',
})
export class PostsService {
  private apiUrl = `${environment.apiUrl}/posts`;

  constructor(private http: HttpClient) {}

  uploadImage(files: File[]): Observable<PostResponse> {
    const formData = new FormData();

    files.forEach((file, index) => {
      formData.append('image', file);
    });

    return this.http.post<PostResponse>(this.apiUrl, formData);
  }
}
