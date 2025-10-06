import { Component } from '@angular/core';
import { Divider } from 'primeng/divider';
import { ProgressSpinner } from 'primeng/progressspinner';
import { ScrollTop } from 'primeng/scrolltop';
import { StyleClass } from 'primeng/styleclass';
import { ButtonModule } from 'primeng/button';
import { DividerModule } from 'primeng/divider';
@Component({
  selector: 'app-project',
  imports: [StyleClass,ButtonModule,ProgressSpinner,DividerModule,ScrollTop],
  templateUrl: './project.html',
  styleUrl: './project.css'
})
export class Project {

}
