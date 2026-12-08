import { TestBed } from '@angular/core/testing';

import { CartService } from './cart-service';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { HttpParams, provideHttpClient, withInterceptors } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { MOCK_CART, MOCK_CART_EMPTY, MOCK_CART_RECIEVED_RESPONSE, MOCK_CART_UPDATE, MOCK_PRODS, MOCK_PRODS_AFTER_DELETE, MOCK_TOKEN } from '../../../shared/utilities/testing';
import { authInterceptor } from '../../../core/interceptors/auth-interceptor';
import { Mocked } from 'vitest';
import { Auth } from '../../../core/auth/services/auth';
import { enviroments } from '../../../../enviroments/enviroment';

describe('CartService', () => {
  let service: CartService;
  let httpTestingController: HttpTestingController;
  let mockAuthService:Partial<Mocked<Auth>>;
  beforeEach(() => {
    mockAuthService = {
      getToken:vi.fn().mockReturnValue(MOCK_TOKEN)
    }
    TestBed.configureTestingModule({
      providers: [CartService, provideHttpClient(withInterceptors([authInterceptor])), provideHttpClientTesting(),{provide:Auth,useValue:mockAuthService}],
    });
    service = TestBed.inject(CartService);
    httpTestingController = TestBed.inject(HttpTestingController);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
  it('should Add Product To Cart', async () => {
    const promise = firstValueFrom(service.AddProductToCart(MOCK_PRODS[0].id));
    const req = httpTestingController.expectOne('https://ecommerce.routemisr.com/api/v2/cart');
    expect(req.request.body).toStrictEqual({ productId: MOCK_PRODS[0].id });
    expect(req.request.method).toBe('POST');
    req.flush(MOCK_PRODS[0]);
    const result = await promise;
    expect(result).toBe(MOCK_PRODS[0]);
  });
  it('should cast an error in case of sending a false product id to add to cart', async () => {
    const promise = firstValueFrom(service.AddProductToCart('bentgan'));
    const req = httpTestingController.expectOne('https://ecommerce.routemisr.com/api/v2/cart');
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toStrictEqual({ productId: 'bentgan' });
    req.flush({
      statusMsg: 'error',
      message:
        'Cast to ObjectId failed for value "bentgan" (type string) at path "_id" for model "Product"',
    });
    const result = await promise;
    expect(result).toStrictEqual({
      statusMsg: 'error',
      message:
        'Cast to ObjectId failed for value "bentgan" (type string) at path "_id" for model "Product"',
    });
  });
  it('should get logged user cart',async()=>{
    const promise = firstValueFrom(service.getLoggedUserCart());
    const req = httpTestingController.expectOne('https://ecommerce.routemisr.com/api/v2/cart');
    expect(req.request.headers.has('token')).toBe(true);
    expect(req.request.headers.get('token')).toBe(MOCK_TOKEN);
    req.flush(MOCK_CART_RECIEVED_RESPONSE);
    const result = await promise;
    expect(result).toBe(MOCK_CART_RECIEVED_RESPONSE);
  });
  it('should remove cart item',async()=>{
    const promise = firstValueFrom(service.removeCartItem(MOCK_PRODS[0]._id));
    const req = httpTestingController.expectOne(enviroments.baseurl+'cart/'+MOCK_PRODS[0]._id);
    expect(MOCK_PRODS.length).toBe(2);
    expect(req.request.method).toBe('DELETE');
    expect(req.request.urlWithParams).toContain(MOCK_PRODS[0]._id);
    req.flush(MOCK_PRODS_AFTER_DELETE);
    const result = await promise;
    expect(result).toBe(MOCK_PRODS_AFTER_DELETE);
    expect(result.length).toBe(1);
  });
  it('should update cart item qty',async()=>{
    const promise = firstValueFrom(service.updateCartQty(MOCK_CART.data.products[0].product._id,MOCK_CART.data.products[0].count+1));
    const req = httpTestingController.expectOne('https://ecommerce.routemisr.com/api/v2/cart/'+MOCK_CART.data.products[0].product._id);
    expect(req.request.method).toBe('PUT');
    expect(req.request.body).toStrictEqual({count:MOCK_CART.data.products[0].count+1});
    req.flush(MOCK_CART_UPDATE);
    const result = await promise;
    expect(result).toBe(MOCK_CART_UPDATE);
  });
  it('should delete the entire cart',async()=>{
    const promise = firstValueFrom(service.deleteEntireCart());
    const req = httpTestingController.expectOne('https://ecommerce.routemisr.com/api/v2/cart');
    expect(req.request.method).toBe('DELETE');
    req.flush(MOCK_CART_EMPTY);
    const result = await promise;
    expect(result).toBe(MOCK_CART_EMPTY);
  });
  afterEach(()=>{
    httpTestingController.verify();
  })
});
