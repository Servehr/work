import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { of, from } from 'rxjs';
import { switchMap, map, take, catchError } from 'rxjs/operators';
import { AuthService } from '../../../service/auth.service';
import { DatabaseService } from '../../../service/db/database.service';


export const unauthenticateGuard: CanActivateFn = () => 
{
  const authService = inject(AuthService);
  const db = inject(DatabaseService);
  const router = inject(Router);

  return authService.isUnAuthenticated$().pipe(
    take(1), // Ensures the observable completes
    switchMap((token) => {
      // If there is NO token, allow the user to access the current route (e.g., Login page)
      if (!token) {
        return of(true);
      }

      // If there IS a token, wrap the Promise in `from()` so RxJS waits for it
      return from(db.getUser()).pipe(
        map((userType) => {
          if (userType?.[0]?.uType === 'admin') {
            return router.createUrlTree(['/admin']); // Fixed typo here
          }
          return router.createUrlTree(['/user']);
        })
      );
    }),
    catchError(() => {
      return of(router.createUrlTree(['/home']));
    })
  );
};

// import { inject } from '@angular/core';
// import { CanActivateChildFn, Router, UrlTree } from '@angular/router';
// import { AuthService } from '../../../service/auth.service';
// import { catchError, Observable, of, tap } from 'rxjs';
// import { DatabaseService } from '../../../service/db/database.service';


// export const unauthenticateGuard: CanActivateChildFn = (childRoute, state)  => 
// {
//    const authService = inject(AuthService)
//    const db = inject(DatabaseService)
//    const router = inject(Router)  
   
//    return authService.isUnAuthenticated$()
//           .pipe(
//              tap(async (token) => 
//               {
//                 if(token)
//                 {
//                   const userType = await db.getUser()
//                   if(userType[0].uType === 'admin')
//                   {
//                     router.navigate(['/dashboad'])
//                   } else {
//                     router.navigate(['/user'])
//                   }
//                 }
//              }),
//              catchError(() => {
//                router.navigate(['/home'])
//                return of(false)
//              })
//           )

// };
