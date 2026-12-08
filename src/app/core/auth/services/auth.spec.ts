import {
  MOCK_FAILED_USER_AUTH_MSG,
  MOCK_USER_REGISTERATION_FULL,
  MOCK_USER_REGISTERATION_NULL,
  MOCK_USER_SIGNIN_FULL,
  MOCK_USER_SIGNIN_RESPONSE,
  MOCK_USER_REGISTERATION_FAIL,
  MOCK_SUCCESS_TOKEN_VERIFICATION,
  MOCK_TOKEN,
} from './../../../shared/utilities/testing';
import { TestBed } from '@angular/core/testing';

import { Auth } from './auth';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { enviroments } from '../../../../enviroments/enviroment';
import { firstValueFrom, of } from 'rxjs';
import { InvalidTokenError } from 'jwt-decode';
import { authInterceptor } from '../../interceptors/auth-interceptor';
import { Mocked } from 'vitest';

describe('Auth', () => {
  let service: Auth;
  let httpTestingController: HttpTestingController;

  beforeEach(() => {

    TestBed.configureTestingModule({
      providers: [Auth, provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(Auth);
    httpTestingController = TestBed.inject(HttpTestingController);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
  it('should sign in user', async () => {
    const promise = firstValueFrom(service.signInUser(MOCK_USER_SIGNIN_FULL));
    const req = httpTestingController.expectOne(enviroments.baseurl + 'auth/signin');
    expect(req.request.body).toBe(MOCK_USER_SIGNIN_FULL);
    req.flush(MOCK_USER_SIGNIN_RESPONSE);
    const result = await promise;
    expect(result).toBe(MOCK_USER_SIGNIN_RESPONSE);
  });
  it('should sign up user', async () => {
    const promise = firstValueFrom(service.signUpUser(MOCK_USER_REGISTERATION_FULL));
    const req = httpTestingController.expectOne(enviroments.baseurl + 'auth/signup');
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(MOCK_USER_REGISTERATION_FULL);
    req.flush(MOCK_USER_SIGNIN_RESPONSE);
    const result = await promise;
    expect(result).toBe(MOCK_USER_SIGNIN_RESPONSE);
  });
  it('should return fail msg on wrong input of data in case of signin', async () => {
    const promise = firstValueFrom(
      service.signInUser({ email: 'beshoyedwar22@gmail.com', password: 'Password' }),
    );
    const req = httpTestingController.expectOne(enviroments.baseurl + 'auth/signin');
    expect(req.request.body).toEqual({ email: 'beshoyedwar22@gmail.com', password: 'Password' });
    expect(req.request.method).toBe('POST');
    req.flush(MOCK_FAILED_USER_AUTH_MSG);
    const result = await promise;
    expect(result).toBe(MOCK_FAILED_USER_AUTH_MSG);
  });
  it('should return fail msg in case of registeration data being sent null', async () => {
    const promise = firstValueFrom(service.signUpUser(MOCK_USER_REGISTERATION_NULL));
    const req = httpTestingController.expectOne(enviroments.baseurl + 'auth/signup');
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toBe(MOCK_USER_REGISTERATION_NULL);
    req.flush(MOCK_USER_REGISTERATION_FAIL);
    const result = await promise;
    expect(result).toBe(MOCK_USER_REGISTERATION_FAIL);
  });
  it('should allow to forget on entering a valid email', async () => {
    const promise = firstValueFrom(service.forgotPassword('johnDoe@gmail.com'));
    const req = httpTestingController.expectOne(enviroments.baseurl + 'auth/forgotPasswords');
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual('johnDoe@gmail.com');
    req.flush({
      statusMsg: 'success',
      message: 'Reset code sent to your email',
    });
    const result = await promise;
    expect(result).toStrictEqual({
      statusMsg: 'success',
      message: 'Reset code sent to your email',
    });
  });
  it('should not allow user to forget password in case of writing a non existent email', async () => {
    const promise = firstValueFrom(service.forgotPassword('egyNode@gmail.com'));
    const req = httpTestingController.expectOne(enviroments.baseurl + 'auth/forgotPasswords');
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual('egyNode@gmail.com');
    req.flush({
      statusMsg: 'fail',
      message: 'There is no user registered with this email address  egyNode@gmail.com',
    });
    const result = await promise;
    expect(result).toStrictEqual({
      statusMsg: 'fail',
      message: 'There is no user registered with this email address  egyNode@gmail.com',
    });
  });
  it('should return a fail msg in case of invalid or expired reset code', async () => {
    const promise = firstValueFrom(service.verifyCode('522668'));
    const req = httpTestingController.expectOne(enviroments.baseurl + 'auth/verifyResetCode');
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual('522668');
    req.flush({
      statusMsg: 'fail',
      message: 'Reset code is invalid or has expired',
    });
    const result = await promise;
    expect(result).toStrictEqual({
      statusMsg: 'fail',
      message: 'Reset code is invalid or has expired',
    });
  });
  it('should reset the password for the user', async () => {
    const promise = firstValueFrom(
      service.resetPassword({ email: 'johnDoe@gmail.com', newPassword: 'Pa$$w0rd' }),
    );
    const req = httpTestingController.expectOne(enviroments.baseurl + 'auth/resetPassword');
    expect(req.request.method).toBe('PUT');
    expect(req.request.body).toEqual({ email: 'johnDoe@gmail.com', newPassword: 'Pa$$w0rd' });
    req.flush({ msg: 'success' });
    const result = await promise;
    expect(result).toStrictEqual({ msg: 'success' });
  });
  it('should check if the user is authenticated or not', async () => {
    service.getToken = vi
      .fn()
      .mockReturnValue(
        'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjZhMTFlZjllZmMzM2Q4MDAxMjBiZTVjOCIsIm5hbWUiOiJCZXNob3kgRWR3YXIiLCJyb2xlIjoidXNlciIsImlhdCI6MTc4MjMwODcyOCwiZXhwIjoxNzkwMDg0NzI4fQ.llv3_X3l8hucZtjqCG8bA9dRZQz3OSElJ3OI2GOhCcE',
      );
    const promise = firstValueFrom(service.isAuthenticated());
    const req = httpTestingController.expectOne(enviroments.baseurl + 'auth/verifyToken');
    expect(req.request.headers.get('token')).toBe(service.getToken());
    expect(req.request.method).toBe('GET');
    req.flush(MOCK_SUCCESS_TOKEN_VERIFICATION);
    const result = await promise;
    expect(result).toBe(true);
  });
  it('should decode token sent to it', async () => {
    const res = service.decodeToken(MOCK_USER_SIGNIN_RESPONSE.token);
    const response = {
      exp: 1790084728,
      iat: 1782308728,
      id: '6a11ef9efc33d800120be5c8',
      name: 'Beshoy Edwar',
      role: 'user',
    };
    expect(res).toStrictEqual(response);

  });
  it('should throw error in case of recieving an invalid token',()=>{
    expect(()=>service.decodeToken(MOCK_USER_SIGNIN_RESPONSE.message)).toThrow(InvalidTokenError);
  });
  afterEach(() => {
    httpTestingController.verify();
  });
});
