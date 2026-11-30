import { Component } from '@angular/core';
import { UsersService } from '../core/users.service';
import { UserFormComponent } from './user-form.component';
import { UsersListComponent } from './users-list.component';

@Component({
  selector: 'app-users-page-isolada',
  imports: [UserFormComponent, UsersListComponent],
  providers: [UsersService],
  templateUrl: './users-page-isolada.component.html',
  styleUrl: './users-page-isolada.component.css',
})
export class UsersPageIsoladaComponent {}
