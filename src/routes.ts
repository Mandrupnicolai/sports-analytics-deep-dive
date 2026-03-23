export const ROUTES = ["overview", "trends", "players", "simulator", "methodology"] as const;
export type AppRoute = (typeof ROUTES)[number];

