import { ComponentFixture, TestBed } from '@angular/core/testing';
import { UsersService } from '../core/users.service';
import { UsersListComponent } from './users-list.component';

describe('UsersListComponent', () => {
  let fixture: ComponentFixture<UsersListComponent>;
  let service: UsersService;
  let element: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [UsersListComponent] }).compileComponents();
    service = TestBed.inject(UsersService);
    fixture = TestBed.createComponent(UsersListComponent);
    element = fixture.nativeElement;
    await fixture.whenStable();
  });

  it('should render the initial users and total', () => {
    expect(element.querySelectorAll('li').length).toBe(2);
    expect(element.textContent).toContain('Total: 2');
  });

  it('should update the list when a user is added to the service', async () => {
    service.add({ nome: 'Grace Hopper', email: 'grace@exemplo.com' });
    await fixture.whenStable();

    expect(element.querySelectorAll('li').length).toBe(3);
    expect(element.textContent).toContain('Grace Hopper');
    expect(element.textContent).toContain('Total: 3');
  });

  it('should remove a user when clicking Excluir and show the empty message', async () => {
    element.querySelector<HTMLButtonElement>('li button')?.click();
    await fixture.whenStable();
    expect(element.querySelectorAll('li').length).toBe(1);

    element.querySelector<HTMLButtonElement>('li button')?.click();
    await fixture.whenStable();
    expect(element.querySelectorAll('li').length).toBe(0);
    expect(element.textContent).toContain('Nenhum usuário.');
    expect(element.textContent).toContain('Total: 0');
  });
});
