// import { inject } from '@angular/core';
// import { CanActivateChildFn, Router, UrlTree } from '@angular/router';
// import { AuthService } from '../../service/auth.service';
// import { catchError, of, tap } from 'rxjs';

// export const AuthorizationGuard: CanActivateChildFn = (childRoute, state) => {

//   const authService = inject(AuthService);
//   const router = inject(Router);


//   return authService.isAdmin$()
//          .pipe(
//             tap((userType) => 
//             {              
//               const userRole = ['technician']
//               if(userType.toLowerCase() === 'admin')
//               {
//                 router.navigate(['/dashboard'])
//               }              
//               if(userRole.includes(userType.toLowerCase()))
//               {
//                  router.navigate(['/user'])
//               }
//               router.navigate(['/'])
//             }),
//             catchError(() => 
//             {
//               router.navigate(['/'])
//               return of(false)
//             })
//          )  

  
  // if(authService.isAdmin$())
  // {
  //    return true
  // }

  // return router.createUrlTree(['auth/login']);
// };





import { inject } from '@angular/core';
import { CanActivateChildFn, Router } from '@angular/router';
import { AuthService } from '../../service/auth.service';
import { catchError, map, of, take } from 'rxjs';

export const AuthorizationGuard: CanActivateChildFn = (childRoute, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  return authService.isAdmin$().pipe(
    take(1),
    map((userType) => {
      const role = userType?.toLowerCase() ?? '';
      const userRoles = ['technician', undefined];

      // return state.url.startsWith('/admin') ? true : router.createUrlTree(['/admin']);
      // console.log(role)

      if (role === 'admin') 
      {
        return state.url.startsWith('/admin') ? true : router.createUrlTree(['/admin']);
        // return state.url.startsWith('/dashboard')
        // return true
      }

      if (userRoles.includes(role)) 
      {
        return state.url.startsWith('/user') ? true : router.createUrlTree(['/user']);
        // return state.url.startsWith('/user')
        // return true
      }

      return router.createUrlTree(['/auth/login']);
    }),
    catchError(() => of(router.createUrlTree(['/'])))
  );
};