import { Component } from '@angular/core';
import { UserFormComponent } from './user-form.component';
import { UsersListComponent } from './users-list.component';

@Component({
  selector: 'app-users-page',
  imports: [UserFormComponent, UsersListComponent],
  templateUrl: './users-page.component.html',
  styleUrl: './users-page.component.css',
})
export class UsersPageComponent {}
