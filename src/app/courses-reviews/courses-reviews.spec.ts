import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CoursesReviews } from './courses-reviews';

describe('CoursesReviews', () => {
  let component: CoursesReviews;
  let fixture: ComponentFixture<CoursesReviews>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CoursesReviews],
    }).compileComponents();

    fixture = TestBed.createComponent(CoursesReviews);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
