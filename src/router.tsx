import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";

export const getRouter = () => {
  const queryClient = new QueryClient();

  const router = createRouter({
    routeTree,
    context: { queryClient },
    scrollRestoration: true,
    // Keep recently viewed news in the router during short browsing sessions;
    // the server/CDN still refreshes public pages every few minutes.
    defaultStaleTime: 60_000,
    defaultPreloadStaleTime: 60_000,
    defaultGcTime: 5 * 60_000,
  });

  return router;
};
