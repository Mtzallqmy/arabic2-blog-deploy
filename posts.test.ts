import { describe, expect, it, beforeAll } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";
import { createCategory, createPost } from "./db";

type AuthenticatedUser = NonNullable<TrpcContext["user"]>;

function createTestContext(): TrpcContext {
  const user: AuthenticatedUser = {
    id: 1,
    openId: "test-user",
    email: "test@example.com",
    name: "Test User",
    loginMethod: "manus",
    role: "admin",
    createdAt: new Date(),
    updatedAt: new Date(),
    lastSignedIn: new Date(),
  };

  return {
    user,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {
      clearCookie: () => {},
    } as TrpcContext["res"],
  };
}

describe("Posts API", () => {
  let testCategoryId: number;

  beforeAll(async () => {
    // Create a test category
    try {
      const result = await createCategory({
        name: "Test Category",
        slug: "test-category-" + Date.now(),
        description: "Test category for posts",
      });
      testCategoryId = Number(result[0].insertId);
    } catch (error) {
      // If category creation fails, use a default ID for testing
      testCategoryId = 1;
    }
  });

  it("should create a new post", async () => {
    const ctx = createTestContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.posts.create({
      title: "Test Post",
      slug: "test-post-" + Date.now(),
      content: "This is a test post content",
      excerpt: "Test excerpt",
      categoryId: testCategoryId,
      status: "draft",
    });

    expect(result).toBeDefined();
  });

  it("should list all posts", async () => {
    const ctx = createTestContext();
    const caller = appRouter.createCaller(ctx);

    const posts = await caller.posts.listAll();

    expect(Array.isArray(posts)).toBe(true);
  });

  it("should get published posts only", async () => {
    const ctx = createTestContext();
    const caller = appRouter.createCaller(ctx);

    const posts = await caller.posts.list();

    expect(Array.isArray(posts)).toBe(true);
    // All returned posts should be published
    posts.forEach((post) => {
      expect(post.status).toBe("published");
    });
  });
});

describe("Categories API", () => {
  it("should list all categories", async () => {
    const ctx = createTestContext();
    const caller = appRouter.createCaller(ctx);

    const categories = await caller.categories.list();

    expect(Array.isArray(categories)).toBe(true);
  });

  it("should create a new category", async () => {
    const ctx = createTestContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.categories.create({
      name: "New Test Category",
      slug: "new-test-category-" + Date.now(),
      description: "A new test category",
    });

    expect(result).toBeDefined();
  });
});

describe("Media API", () => {
  it("should list user media", async () => {
    const ctx = createTestContext();
    const caller = appRouter.createCaller(ctx);

    const media = await caller.media.list();

    expect(Array.isArray(media)).toBe(true);
  });

  it("should upload a file", async () => {
    const ctx = createTestContext();
    const caller = appRouter.createCaller(ctx);

    // Create a simple test file (1x1 transparent PNG)
    const testImageBase64 = "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==";

    const result = await caller.media.upload({
      fileName: "test-image.png",
      fileData: testImageBase64,
      mimeType: "image/png",
    });

    expect(result).toBeDefined();
    expect(result.url).toBeDefined();
    expect(result.fileKey).toBeDefined();
    expect(typeof result.url).toBe("string");
  });
});
