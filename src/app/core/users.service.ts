import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface User {
  id: number;
  nome: string;
  email: string;
}

@Injectable({
  providedIn: 'root',
})
export class UsersService {
  private seed: User[] = [
    { id: 1, nome: 'Ada Lovelace', email: 'ada@exemplo.com' },
    { id: 2, nome: 'Linus Torvalds', email: 'linus@exemplo.com' },
  ];
  private nextId = 3;
  private usersSubject = new BehaviorSubject<User[]>(this.seed);

  readonly users$: Observable<User[]> = this.usersSubject.asObservable();

  list(): User[] {
    return this.usersSubject.value;
  }

  getById(id: number): User | null {
    return this.usersSubject.value.find((u) => u.id === id) ?? null;
  }

  add(data: Omit<User, 'id'>): User {
    const user: User = { id: this.nextId++, ...data };
    this.usersSubject.next([...this.usersSubject.value, user]);
    return user;
  }

  update(id: number, patch: Partial<Omit<User, 'id'>>): User | null {
    const atual = this.getById(id);
    if (!atual) {
      return null;
    }
    const atualizado: User = { ...atual, ...patch };
    this.usersSubject.next(this.usersSubject.value.map((u) => (u.id === id ? atualizado : u)));
    return atualizado;
  }

  remove(id: number): void {
    this.usersSubject.next(this.usersSubject.value.filter((u) => u.id !== id));
  }
}
