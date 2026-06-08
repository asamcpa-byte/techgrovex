import { describe, it, expect, vi } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

// Mock database functions
vi.mock("./db", () => ({
  createContactSubmission: vi.fn(async () => {
    return { insertId: 1 };
  }),
  getContactSubmissions: vi.fn(async () => [
    {
      id: 1,
      name: "John Doe",
      email: "john@example.com",
      phone: "+1234567890",
      company: "Acme Corp",
      service: "Web Development",
      message: "We need a new website",
      status: "new",
      createdAt: new Date(),
      updatedAt: new Date(),
    },
  ]),
  updateContactSubmissionStatus: vi.fn(async () => ({ changes: 1 })),
}));

function createPublicContext(): TrpcContext {
  return {
    user: null,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {} as TrpcContext["res"],
  };
}

function createAdminContext(): TrpcContext {
  return {
    user: {
      id: 1,
      openId: "admin-user",
      email: "admin@example.com",
      name: "Admin User",
      loginMethod: "manus",
      role: "admin" as const,
      createdAt: new Date(),
      updatedAt: new Date(),
      lastSignedIn: new Date(),
    },
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {} as TrpcContext["res"],
  };
}

describe("contact.submit", () => {
  it("should accept a valid contact submission", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.contact.submit({
      name: "John Doe",
      email: "john@example.com",
      phone: "+1234567890",
      company: "Acme Corp",
      service: "Web Development",
      message: "We need a new website for our business",
    });

    expect(result).toBeDefined();
    expect(result.success).toBe(true);
    expect(typeof result.message).toBe("string");
  });

  it("should reject submission with missing required fields", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    try {
      await caller.contact.submit({
        name: "",
        email: "john@example.com",
        service: "Web Development",
        message: "We need a new website",
      });
      expect.fail("Should have thrown an error");
    } catch (error: any) {
      expect(error.message).toMatch(/2|characters/);
    }
  });

  it("should reject submission with invalid email", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    try {
      await caller.contact.submit({
        name: "John Doe",
        email: "invalid-email",
        service: "Web Development",
        message: "We need a new website",
      });
      expect.fail("Should have thrown an error");
    } catch (error: any) {
      expect(error.message).toMatch(/Invalid|email/);
    }
  });

  it("should reject submission with short message", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    try {
      await caller.contact.submit({
        name: "John Doe",
        email: "john@example.com",
        service: "Web Development",
        message: "Short",
      });
      expect.fail("Should have thrown an error");
    } catch (error: any) {
      expect(error.message).toMatch(/10|characters/);
    }
  });
});

describe("contact.list", () => {
  it("should allow admin to list submissions", async () => {
    const ctx = createAdminContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.contact.list({
      limit: 50,
      offset: 0,
    });

    expect(Array.isArray(result)).toBe(true);
    if (result.length > 0) {
      expect(result[0]?.name).toBeDefined();
    }
  });

  it("should reject unauthenticated users from listing submissions", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    try {
      await caller.contact.list({
        limit: 50,
        offset: 0,
      });
      expect.fail("Should have thrown an error");
    } catch (error: any) {
      expect(error).toBeDefined();
    }
  });
});

describe("contact.updateStatus", () => {
  it("should allow admin to update submission status", async () => {
    const ctx = createAdminContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.contact.updateStatus({
      id: 1,
      status: "responded",
    });

    expect(result).toBeDefined();
    expect(typeof result.success).toBe("boolean");
  });

  it("should reject unauthenticated users from updating status", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    try {
      await caller.contact.updateStatus({
        id: 1,
        status: "responded",
      });
      expect.fail("Should have thrown an error");
    } catch (error: any) {
      expect(error).toBeDefined();
    }
  });

  it("should only accept valid status values", async () => {
    const ctx = createAdminContext();
    const caller = appRouter.createCaller(ctx);

    try {
      await caller.contact.updateStatus({
        id: 1,
        status: "invalid" as any,
      });
      expect.fail("Should have thrown an error");
    } catch (error: any) {
      expect(error.message).toMatch(/Invalid|option/);
    }
  });
});
