import { AsyncPipe, NgFor, NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { Observable } from 'rxjs';
import { User, UsersService } from '../core/users.service';

@Component({
  selector: 'app-users-list',
  imports: [NgFor, NgIf, AsyncPipe],
  templateUrl: './users-list.component.html',
  styleUrl: './users-list.component.css',
})
export class UsersListComponent {
  users$: Observable<User[]>;

  constructor(private readonly usersService: UsersService) {
    this.users$ = this.usersService.users$;
  }

  remove(id: number): void {
    this.usersService.remove(id);
  }
}
