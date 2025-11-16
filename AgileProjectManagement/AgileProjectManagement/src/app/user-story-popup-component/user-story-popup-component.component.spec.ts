import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserStoryPopupComponentComponent } from './user-story-popup-component.component';

describe('UserStoryPopupComponentComponent', () => {
  let component: UserStoryPopupComponentComponent;
  let fixture: ComponentFixture<UserStoryPopupComponentComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [UserStoryPopupComponentComponent]
    });
    fixture = TestBed.createComponent(UserStoryPopupComponentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
