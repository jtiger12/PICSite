// Harness stand-in for lightning/uiGraphQLApi. The platform's LWC compiler
// only accepts a wire adapter imported straight from the module that defines
// it, so the components import `graphql` from lightning/uiGraphQLApi rather
// than through c/portalApi. The harness maps that module here and hands back
// the mock adapter the mock c/portalApi defines, so both run the same code.
export { gql, graphql, refreshGraphQL } from 'c/portalApi';
