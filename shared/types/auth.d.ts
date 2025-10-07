declare module "#auth-utils" {
  interface User {
    email?: string;
    password?: string;
  }

  interface UserSession {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    extended?: any;
    loggedInAt: number;
  }

  interface SecureSessionData {}
}

export {};
