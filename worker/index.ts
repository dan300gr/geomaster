import handler from "vinext/server/app-router-entry";

type WorkerContext = {
  waitUntil(promise: Promise<unknown>): void;
  passThroughOnException(): void;
};

const worker = {
  fetch(request: Request, env: Record<string, unknown>, context: WorkerContext): Promise<Response> {
    return handler.fetch(request, env, context);
  },
};

export default worker;
