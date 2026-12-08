import { TestBed } from '@angular/core/testing';

import { CategoriesService } from './categories-service';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideHttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { enviroments } from '../../../../enviroments/enviroment';
import { MOCK_CATEGORIES } from '../../../shared/utilities/testing';

describe('CategoriesService', () => {
  let service: CategoriesService;
  let httpTestingController:HttpTestingController;
  beforeEach(() => {
    TestBed.configureTestingModule({providers:[CategoriesService,provideHttpClient(),provideHttpClientTesting()]});
    service = TestBed.inject(CategoriesService);
    httpTestingController = TestBed.inject(HttpTestingController);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
  it('should get all categories',async()=>{
    const promise = firstValueFrom(service.getAllCategories());
    const req = httpTestingController.expectOne(enviroments.baseurl+'categories');
    expect(req.request.method).toBe('GET');
    req.flush(MOCK_CATEGORIES);
    const result = await promise;
    expect(result).toBe(MOCK_CATEGORIES);
  });
});
