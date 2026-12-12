import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";

export const getRouter = () => {
  const queryClient = new QueryClient();
  // Only the browser can distinguish a reload from navigation through history.
  const navigation =
    typeof window === "undefined"
      ? undefined
      : (performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined);

  const router = createRouter({
    routeTree,
    context: { queryClient },
    scrollRestoration: () => !!navigation && navigation.type !== "reload",
    scrollRestorationBehavior: "instant",
    defaultPreloadStaleTime: 0,
  });

  return router;
};
