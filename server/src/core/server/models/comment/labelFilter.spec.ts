import { labelFilter, REJECT_CODE, REJECT_VETO_CODES } from "./comment";

it("reject lane skips comments with a veto lane", () => {
  expect(labelFilter(REJECT_CODE)).toEqual({
    $and: [
      { labels: { $elemMatch: { code: "tsp_score", categories: "reject" } } },
      { "labels.code": { $nin: REJECT_VETO_CODES } },
    ],
  });
});
