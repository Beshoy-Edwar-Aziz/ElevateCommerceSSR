import { TestBed } from '@angular/core/testing';

import { OrderService } from './order-service';
import { HttpClient, provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { firstValueFrom } from 'rxjs';
import { MOCK_CART, MOCK_DECODED, MOCK_GET_LOGGED_USER_ORDERS, MOCK_LOGGED_USER_ORDERS, MOCK_TOKEN } from '../../../shared/utilities/testing';
import { enviroments } from '../../../../enviroments/enviroment';
import { authInterceptor } from '../../../core/interceptors/auth-interceptor';
import { Mocked } from 'vitest';
import { Auth } from '../../../core/auth/services/auth';

describe('OrderService', () => {
  let service: OrderService;
  let httpTestingController: HttpTestingController;
  let mockAuthService:Partial<Mocked<Auth>>;
  beforeEach(() => {
    mockAuthService = {
      getToken:vi.fn().mockReturnValue(MOCK_TOKEN),

    }
    TestBed.configureTestingModule({
      providers: [{provide:Auth,useValue:mockAuthService},OrderService, provideHttpClient(withInterceptors([authInterceptor])), provideHttpClientTesting()],
    });
    service = TestBed.inject(OrderService);
    httpTestingController = TestBed.inject(HttpTestingController);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
  it('should create cash checkout', async () => {
    const promise = firstValueFrom(
      service.createCashCheckout(MOCK_CART.cartId, {
        details: 'awdwad',
        phone: '01201493556',
        city: 'cairo',
      }),
    );
    const req = httpTestingController.expectOne(enviroments.baseurl + 'orders/' + MOCK_CART.cartId);
    expect(req.request.urlWithParams).toContain(MOCK_CART.cartId);
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toStrictEqual({
      shippingAddress: { details: 'awdwad', phone: '01201493556', city: 'cairo' },
    });
    req.flush(MOCK_GET_LOGGED_USER_ORDERS);
    const result = await promise;
    expect(result).toBe(MOCK_GET_LOGGED_USER_ORDERS);
  });
  it('should create visa checkout', async () => {
    const successUrl = encodeURIComponent('https://elevatecommercessr.vercel.app/#/');
    const promise = firstValueFrom(
      service.createVisaCheckout(MOCK_CART.cartId, {
        details: 'awdwad',
        phone: '01201493556',
        city: 'cairo',
      }),
    );
    const req = httpTestingController.expectOne(
      enviroments.baseurl + 'orders/checkout-session/' + MOCK_CART.cartId + '?url=' + successUrl,
    );
    expect(req.request.method).toBe('POST');
    expect(req.request.headers.get('token')).toBe(MOCK_TOKEN);
    expect(req.request.body).toStrictEqual({
      shippingAddress: { details: 'awdwad', phone: '01201493556', city: 'cairo' },
    });
    req.flush({
      success_url:'stripe.com/adwkjadkjajkndkw'
    });
    const result = await promise;
    expect(result).toStrictEqual({
      success_url:'stripe.com/adwkjadkjajkndkw'
    });
  });
  it('should get logged user orders',async()=>{
    const promise = firstValueFrom(service.getLoggedUserOrders(MOCK_DECODED.id));
    const req = httpTestingController.expectOne(enviroments.baseurl+'orders/user/'+MOCK_DECODED.id);
    expect(req.request.urlWithParams).toContain(MOCK_DECODED.id);
    expect(req.request.method).toBe('GET');
    req.flush(MOCK_LOGGED_USER_ORDERS);
    const result = await promise;
    expect(result).toBe(MOCK_LOGGED_USER_ORDERS);
  });
  afterEach(()=>{
    httpTestingController.verify();
  })
});
