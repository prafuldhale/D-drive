import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserStoriesListComponentComponent } from './user-stories-list-component.component';

describe('UserStoriesListComponentComponent', () => {
  let component: UserStoriesListComponentComponent;
  let fixture: ComponentFixture<UserStoriesListComponentComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [UserStoriesListComponentComponent]
    });
    fixture = TestBed.createComponent(UserStoriesListComponentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
