import { modifyQuery } from "coral-framework/utils";

/**
 * narraltiv: article URL that opens the comment section at this comment. The
 * TSP site opens the section on `commentId`; the Coral embed reads `commentID`.
 */
export default function getFrontendURL(storyURL: string, commentID: string) {
  return modifyQuery(storyURL, { commentID, commentId: commentID });
}
