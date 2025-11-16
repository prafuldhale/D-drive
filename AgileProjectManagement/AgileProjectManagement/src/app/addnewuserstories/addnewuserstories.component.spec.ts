import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddnewuserstoriesComponent } from './addnewuserstories.component';

describe('AddnewuserstoriesComponent', () => {
  let component: AddnewuserstoriesComponent;
  let fixture: ComponentFixture<AddnewuserstoriesComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AddnewuserstoriesComponent]
    });
    fixture = TestBed.createComponent(AddnewuserstoriesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
