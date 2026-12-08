import { TestBed } from '@angular/core/testing';

import { BrandService } from './brand-service';
import { HttpParams, provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { firstValueFrom } from 'rxjs';
import { enviroments } from '../../../../enviroments/enviroment';
import { MOCK_BRANDS } from '../../../shared/utilities/testing';

describe('BrandService', () => {
  let service: BrandService;
  let httpTestingController: HttpTestingController
  beforeEach(() => {
    TestBed.configureTestingModule({providers:[BrandService,provideHttpClient(),provideHttpClientTesting()]});
    service = TestBed.inject(BrandService);
    httpTestingController = TestBed.inject(HttpTestingController);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
  it('should fetch all brands',async()=>{
    const promise = firstValueFrom(service.getAllBrands(1));
    const req = httpTestingController.expectOne(enviroments.baseurl+'brands?page=1');
    expect(req.request.method).toBe('GET');
    expect(req.request.urlWithParams.split(enviroments.baseurl+'brands?page=').join('')).toBe('1');
    req.flush(MOCK_BRANDS);
    const result = await promise;
    expect(result).toBe(MOCK_BRANDS);
  });
  it('should fetch a specific brand',async()=>{
    const promise = firstValueFrom(service.getSpecificBrand(MOCK_BRANDS.data[0]._id));
    const req = httpTestingController.expectOne(enviroments.baseurl+'brands/'+MOCK_BRANDS.data[0]._id);
    expect(req.request.method).toBe('GET');
    req.flush(MOCK_BRANDS.data[0]);
    const result = await promise;
    expect(result).toBe(MOCK_BRANDS.data[0]);
  });
});
