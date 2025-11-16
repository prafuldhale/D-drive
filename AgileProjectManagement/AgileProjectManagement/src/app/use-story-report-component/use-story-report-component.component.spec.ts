import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UseStoryReportComponentComponent } from './use-story-report-component.component';

describe('UseStoryReportComponentComponent', () => {
  let component: UseStoryReportComponentComponent;
  let fixture: ComponentFixture<UseStoryReportComponentComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [UseStoryReportComponentComponent]
    });
    fixture = TestBed.createComponent(UseStoryReportComponentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
