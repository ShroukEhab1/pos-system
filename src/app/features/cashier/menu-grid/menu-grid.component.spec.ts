import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';

import { MenuGridComponent } from './menu-grid.component';

describe('MenuGridComponent', () => {
  let component: MenuGridComponent;
  let fixture: ComponentFixture<MenuGridComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [MenuGridComponent],
      imports: [FormsModule],
    });
    fixture = TestBed.createComponent(MenuGridComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
