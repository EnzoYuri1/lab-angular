import { TestBed } from '@angular/core/testing';
import { firstValueFrom } from 'rxjs';
import { User, UsersService } from './users.service';

describe('UsersService', () => {
  let service: UsersService;
  let emissoes: User[][];

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(UsersService);
    emissoes = [];
    service.users$.subscribe((users) => emissoes.push(users));
  });

  it('should start with the two seed users', () => {
    expect(service.list().map((u) => u.nome)).toEqual(['Ada Lovelace', 'Linus Torvalds']);
    expect(emissoes.length).toBe(1);
  });

  it('should add a user with the next id and emit the new list', async () => {
    const anterior = service.list();
    const novo = service.add({ nome: 'Grace Hopper', email: 'grace@exemplo.com' });

    expect(novo).toEqual({ id: 3, nome: 'Grace Hopper', email: 'grace@exemplo.com' });
    expect(service.list().length).toBe(3);
    expect(anterior.length).toBe(2);
    expect(emissoes.length).toBe(2);
    expect((await firstValueFrom(service.users$)).at(-1)).toEqual(novo);
  });

  it('should find a user by id and return null for an unknown id', () => {
    expect(service.getById(1)?.nome).toBe('Ada Lovelace');
    expect(service.getById(999)).toBeNull();
  });

  it('should update a user immutably and emit the new list', () => {
    const anterior = service.list();
    const atualizado = service.update(1, { nome: 'Ada King' });

    expect(atualizado).toEqual({ id: 1, nome: 'Ada King', email: 'ada@exemplo.com' });
    expect(service.getById(1)?.nome).toBe('Ada King');
    expect(anterior[0].nome).toBe('Ada Lovelace');
    expect(emissoes.length).toBe(2);
    expect(emissoes[1][0].nome).toBe('Ada King');
  });

  it('should return null and not emit when updating an unknown id', () => {
    expect(service.update(999, { nome: 'Ninguém' })).toBeNull();
    expect(emissoes.length).toBe(1);
  });

  it('should remove a user and emit the new list', () => {
    const anterior = service.list();
    service.remove(1);

    expect(service.getById(1)).toBeNull();
    expect(service.list().length).toBe(1);
    expect(anterior.length).toBe(2);
    expect(emissoes.length).toBe(2);
    expect(emissoes[1].map((u) => u.id)).toEqual([2]);
  });

  it('should keep the list unchanged when removing an unknown id', () => {
    service.remove(999);

    expect(service.list().length).toBe(2);
  });
});
