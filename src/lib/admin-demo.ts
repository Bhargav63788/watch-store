export function validateAdminDemoCredentials(username: string, password: string): boolean {
  return username.trim() === "Admin" && password === "admin123";
}
