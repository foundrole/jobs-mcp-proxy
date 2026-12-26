declare module "bun:test" {
  interface Matchers<T> {
    toBeValidUrl(): void;
  }
}

export {};
