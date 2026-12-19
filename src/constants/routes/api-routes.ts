export const ApiProxy = {
  SOURCE: '/api/:path*',
} as const;

/** Product endpoints are added with each module. API liveness is `GET /` on the server. */
export const ApiRoutes = {} as const;
