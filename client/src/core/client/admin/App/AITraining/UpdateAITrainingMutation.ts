import { graphql } from "react-relay";
import { Environment } from "relay-runtime";

import {
  commitMutationPromiseNormalized,
  createMutation,
  MutationInput,
} from "coral-framework/lib/relay";

import { UpdateAITrainingMutation as MutationTypes } from "coral-admin/__generated__/UpdateAITrainingMutation.graphql";

let clientMutationId = 0;

const UpdateAITrainingMutation = createMutation(
  "updateAITraining",
  (
    environment: Environment,
    input: MutationInput<MutationTypes> & { userID: string }
  ) =>
    commitMutationPromiseNormalized<MutationTypes>(environment, {
      mutation: graphql`
        mutation UpdateAITrainingMutation($input: UpdateAITrainingInput!) {
          updateAITraining(input: $input) {
            user {
              id
              aiTraining
            }
            clientMutationId
          }
        }
      `,
      optimisticResponse: {
        updateAITraining: {
          user: {
            id: input.userID,
            aiTraining: input.aiTraining,
          },
          clientMutationId: clientMutationId.toString(),
        },
      },
      variables: {
        input: {
          aiTraining: input.aiTraining,
          clientMutationId: (clientMutationId++).toString(),
        },
      },
    })
);

export default UpdateAITrainingMutation;
