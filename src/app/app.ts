import { Component, OnInit, signal } from '@angular/core';
import { MenubarModule } from 'primeng/menubar';
import { MenuItem } from 'primeng/api';
import { Menubar } from 'primeng/menubar';
import { RouterModule } from '@angular/router';
@Component({
  selector: 'app-root',
  imports: [Menubar,RouterModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App  implements OnInit{
  protected readonly title = signal('primg_angular');


      items: MenuItem[] | undefined;


      ngOnInit(): void {
           this.items = [
            {
                label: 'Home',
                icon: 'pi pi-home',

routerLink: ['/home'],
                styleClass: 'home-menu-item'
            },
            {
                label: 'Form',
                icon: 'pi pi-star',routerLink: ['/form']
            },{
                label: 'Projects',
                icon: 'pi pi-search',
                routerLink: ['/project'],
                items: [
                    {
                        label: 'Table',
                        icon: 'pi pi-bolt',routerLink: ['/project/table']
                    },
                    {
                        label: 'Templates',
                        icon: 'pi pi-palette',
                        items: [
                            {
                                label: 'Apollo',
                                icon: 'pi pi-palette'
                            },

                        ]
                    }
                ]
            },
            {
                label: 'Contact',
                icon: 'pi pi-envelope'
            }
        ]
    }
      }

