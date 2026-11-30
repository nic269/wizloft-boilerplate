import type { ApiClientOptions } from "./shared";
import { createApiClient } from "./shared";

export const createServerApiClient = (options: ApiClientOptions) =>
  createApiClient(options);
