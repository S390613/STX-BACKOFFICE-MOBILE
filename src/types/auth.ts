export type LoginRequest = Partial<{
  UserId: string;
  SessionId: string;
  Target_App: string;
  Link: string;
  Calling_App: string;
  AuthToken: string;
  SecureToken: string;
  OdinSessionToken: string;
}>;
