import React from "react";
import { graphql } from "react-relay";

import { withFragmentContainer } from "coral-framework/lib/relay";
import {
  SignOutMutation,
  withSignOutMutation,
} from "coral-framework/mutations";

import { UserMenuContainer_viewer as ViewerData } from "coral-admin/__generated__/UserMenuContainer_viewer.graphql";

import { ReplyStyleModal } from "../ReplyStyle";
import UserMenu from "./UserMenu";

interface Props {
  signOut: SignOutMutation;
  viewer: ViewerData | null;
}

interface State {
  replyStyleOpen: boolean;
}

class UserMenuContainer extends React.Component<Props, State> {
  public state: State = { replyStyleOpen: false };
  private handleSignOut = () => this.props.signOut();
  private openReplyStyle = () => this.setState({ replyStyleOpen: true });
  private closeReplyStyle = () => this.setState({ replyStyleOpen: false });
  public render() {
    const { viewer } = this.props;
    // narraltiv: hidden unless the viewer has the reply suggestions flag.
    const replySuggestions = !!viewer?.replySuggestions;
    return (
      <>
        <UserMenu
          onSignOut={this.handleSignOut}
          onReplyStyle={replySuggestions ? this.openReplyStyle : undefined}
          username={(viewer && viewer.username) || ""}
        />
        {replySuggestions && (
          <ReplyStyleModal
            open={this.state.replyStyleOpen}
            replyStyle={viewer?.replyStyle ?? null}
            onClose={this.closeReplyStyle}
          />
        )}
      </>
    );
  }
}

const enhanced = withSignOutMutation(
  withFragmentContainer<Props>({
    viewer: graphql`
      fragment UserMenuContainer_viewer on User {
        username
        replySuggestions
        replyStyle
      }
    `,
  })(UserMenuContainer)
);

export default enhanced;
