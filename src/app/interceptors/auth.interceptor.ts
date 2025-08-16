import { HttpInterceptorFn, HttpRequest } from '@angular/common/http';

export const AuthInterceptor: HttpInterceptorFn = (
  req: HttpRequest<unknown>,
  next
) => {
  // For cookie-based authentication, we don't need to manually add headers
  // The browser will automatically include cookies in requests to the same domain
  // Just ensure credentials are included
  const authReq = req.clone({
    withCredentials: true,
  });

  return next(authReq);
};
