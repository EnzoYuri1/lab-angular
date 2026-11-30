import { TestBed } from '@angular/core/testing';
import { UsersService } from '../core/users.service';
import { UsersPageIsoladaComponent } from './users-page-isolada.component';
import { UsersPageComponent } from './users-page.component';

describe('Escopo do UsersService', () => {
  it('should give the isolated page its own instance, different from the root one', async () => {
    await TestBed.configureTestingModule({
      imports: [UsersPageIsoladaComponent],
    }).compileComponents();

    const raiz = TestBed.inject(UsersService);
    const fixture = TestBed.createComponent(UsersPageIsoladaComponent);
    const local = fixture.debugElement.injector.get(UsersService);

    expect(local).not.toBe(raiz);

    local.add({ nome: 'Grace Hopper', email: 'grace@exemplo.com' });
    expect(local.list().length).toBe(3);
    expect(raiz.list().length).toBe(2);
  });

  it('should share the root instance with the regular page', async () => {
    await TestBed.configureTestingModule({ imports: [UsersPageComponent] }).compileComponents();

    const raiz = TestBed.inject(UsersService);
    const fixture = TestBed.createComponent(UsersPageComponent);

    expect(fixture.debugElement.injector.get(UsersService)).toBe(raiz);
  });
});
