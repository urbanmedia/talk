import { graphql } from "react-relay";
import { Environment } from "relay-runtime";

import {
  commitMutationPromiseNormalized,
  createMutation,
  MutationInput,
} from "coral-framework/lib/relay";

import { UpdateReplyStyleMutation as MutationTypes } from "coral-admin/__generated__/UpdateReplyStyleMutation.graphql";

let clientMutationId = 0;

const UpdateReplyStyleMutation = createMutation(
  "updateReplyStyle",
  (environment: Environment, input: MutationInput<MutationTypes>) =>
    commitMutationPromiseNormalized<MutationTypes>(environment, {
      mutation: graphql`
        mutation UpdateReplyStyleMutation($input: UpdateReplyStyleInput!) {
          updateReplyStyle(input: $input) {
            user {
              id
              replyStyle
            }
            clientMutationId
          }
        }
      `,
      variables: {
        input: {
          replyStyle: input.replyStyle,
          clientMutationId: (clientMutationId++).toString(),
        },
      },
    })
);

export default UpdateReplyStyleMutation;
