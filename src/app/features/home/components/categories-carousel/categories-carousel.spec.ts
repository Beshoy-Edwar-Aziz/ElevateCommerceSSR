import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CategoriesCarousel } from './categories-carousel';
import { provideTranslateService } from '@ngx-translate/core';
import { MOCK_CATEGORIES } from '../../../../shared/utilities/testing';

describe('CategoriesCarousel', () => {
  let component: CategoriesCarousel;
  let fixture: ComponentFixture<CategoriesCarousel>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CategoriesCarousel],
      providers:[provideTranslateService()]
    }).compileComponents();

    fixture = TestBed.createComponent(CategoriesCarousel);
    fixture.componentRef.setInput('categoriesList',MOCK_CATEGORIES);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create and intialize input', () => {
    expect(component.categoriesList).toEqual(MOCK_CATEGORIES);
    expect(component).toBeTruthy();
  });
});
