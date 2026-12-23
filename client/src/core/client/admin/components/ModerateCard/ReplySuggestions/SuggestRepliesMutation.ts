import { graphql } from "react-relay";
import { Environment } from "relay-runtime";

import {
  commitMutationPromiseNormalized,
  createMutation,
  MutationInput,
} from "coral-framework/lib/relay";

import { SuggestRepliesMutation as MutationTypes } from "coral-admin/__generated__/SuggestRepliesMutation.graphql";

let clientMutationId = 0;

const SuggestRepliesMutation = createMutation(
  "suggestReplies",
  (environment: Environment, input: MutationInput<MutationTypes>) =>
    commitMutationPromiseNormalized<MutationTypes>(environment, {
      mutation: graphql`
        mutation SuggestRepliesMutation($input: SuggestRepliesInput!) {
          suggestReplies(input: $input) {
            id
            suggestions {
              strategy
              text
            }
            clientMutationId
          }
        }
      `,
      variables: {
        input: {
          commentID: input.commentID,
          clientMutationId: (clientMutationId++).toString(),
        },
      },
    })
);

export default SuggestRepliesMutation;
