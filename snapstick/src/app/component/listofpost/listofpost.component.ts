import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-listofpost',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './listofpost.component.html',
  styleUrl: './listofpost.component.css'
})
export class ListofpostComponent {
  posts: any[] = [];

  addPost(post: any) {
    this.posts.push(post);
    console.log('New post added:', post);
  }

  deletePost(index: number) {
    this.posts.splice(index, 1);
    console.log(`Post at index ${index} deleted`);
  }
  

}