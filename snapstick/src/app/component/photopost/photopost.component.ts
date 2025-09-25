import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-photopost',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './photopost.component.html',
  styleUrl: './photopost.component.css'
})
export class PhotopostComponent {

  postPhoto(data: any) {
    console.log(data.value);

    const photoTitle = data.value.photoTitle;
    const photoDescription = data.value.photoDescription;

    console.log(`Photo Title: ${photoTitle}, Photo Description: ${photoDescription}`);
  }

}
