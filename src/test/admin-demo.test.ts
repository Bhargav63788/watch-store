import { describe, expect, it } from "vitest";
import { validateAdminDemoCredentials } from "@/lib/admin-demo";

describe("local admin demo credentials", () => {
  it("accepts the configured demo username and password", () => {
    expect(validateAdminDemoCredentials("Admin", "admin123")).toBe(true);
    expect(validateAdminDemoCredentials(" Admin ", "admin123")).toBe(true);
  });

  it("rejects other usernames and passwords", () => {
    expect(validateAdminDemoCredentials("admin", "admin123")).toBe(false);
    expect(validateAdminDemoCredentials("Admin", "wrong")).toBe(false);
  });
});
