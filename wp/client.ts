import { GraphQLClient } from "graphql-request";

export const WP_CACHE_TAG = "wp-content";

export const wpClient = new GraphQLClient(
  process.env.WP_GRAPHQL_ENDPOINT!,
  {
    next: { revalidate: 3600, tags: [WP_CACHE_TAG] },
  },
);

export const wpPopupClient = new GraphQLClient(
  process.env.WP_GRAPHQL_ENDPOINT!,
  {
    next: { revalidate: 300, tags: [WP_CACHE_TAG] },
  },
);