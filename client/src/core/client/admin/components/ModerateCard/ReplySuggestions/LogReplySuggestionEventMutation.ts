import { graphql } from "react-relay";
import { Environment } from "relay-runtime";

import {
  commitMutationPromiseNormalized,
  createMutation,
  MutationInput,
} from "coral-framework/lib/relay";

import { LogReplySuggestionEventMutation as MutationTypes } from "coral-admin/__generated__/LogReplySuggestionEventMutation.graphql";

let clientMutationId = 0;

const LogReplySuggestionEventMutation = createMutation(
  "logReplySuggestionEvent",
  (environment: Environment, input: MutationInput<MutationTypes>) =>
    commitMutationPromiseNormalized<MutationTypes>(environment, {
      mutation: graphql`
        mutation LogReplySuggestionEventMutation(
          $input: LogReplySuggestionEventInput!
        ) {
          logReplySuggestionEvent(input: $input) {
            clientMutationId
          }
        }
      `,
      variables: {
        input: {
          id: input.id,
          index: input.index,
          kind: input.kind,
          clientMutationId: (clientMutationId++).toString(),
        },
      },
    })
);

export default LogReplySuggestionEventMutation;
