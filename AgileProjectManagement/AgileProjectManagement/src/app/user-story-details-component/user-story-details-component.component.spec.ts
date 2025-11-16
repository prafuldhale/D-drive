import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserStoryDetailsComponentComponent } from './user-story-details-component.component';

describe('UserStoryDetailsComponentComponent', () => {
  let component: UserStoryDetailsComponentComponent;
  let fixture: ComponentFixture<UserStoryDetailsComponentComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [UserStoryDetailsComponentComponent]
    });
    fixture = TestBed.createComponent(UserStoryDetailsComponentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
