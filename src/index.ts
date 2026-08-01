import { DurableObject } from "cloudflare:workers";
import { Hono } from "hono";

export class App extends DurableObject {
  private app = new Hono();

  constructor(state: DurableObjectState, env: any) {
    super(state, env);
    
    this.app.get("/api/hello", (c) => c.json({ message: "Welcome to BTP Construct API" }));
  }

  async fetch(request: Request) {
    return this.app.fetch(request);
  }
}
