import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateProductBacklogComponent } from './create-product-backlog.component';

describe('CreateProductBacklogComponent', () => {
  let component: CreateProductBacklogComponent;
  let fixture: ComponentFixture<CreateProductBacklogComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CreateProductBacklogComponent]
    });
    fixture = TestBed.createComponent(CreateProductBacklogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
