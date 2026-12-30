export class AuthResponse
{

    constructor(
      public firstname: string, 
      public surname: string,
      public message: string,
      public token: string,
      public uType: string, 
      public firstTimer: boolean,
      public passport: string
    ){}
}