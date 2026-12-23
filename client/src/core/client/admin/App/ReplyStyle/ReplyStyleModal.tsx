import { Localized } from "@fluent/react/compat";
import React, { FunctionComponent, useCallback, useState } from "react";

import ModalHeader from "coral-admin/components/ModalHeader";
import { useMutation } from "coral-framework/lib/relay";
import {
  Button,
  Card,
  CardCloseButton,
  Flex,
  HorizontalGutter,
  Modal,
  Textarea,
} from "coral-ui/components/v2";

import UpdateReplyStyleMutation from "./UpdateReplyStyleMutation";

import styles from "./ReplyStyleModal.css";

interface Props {
  open: boolean;
  replyStyle: string | null;
  onClose: () => void;
}

/** narraltiv: the moderator's own style prompt for reply suggestions. */
const ReplyStyleModal: FunctionComponent<Props> = ({
  open,
  replyStyle,
  onClose,
}) => {
  const updateReplyStyle = useMutation(UpdateReplyStyleMutation);
  const [value, setValue] = useState(replyStyle ?? "");
  const [saving, setSaving] = useState(false);
  const [failed, setFailed] = useState(false);

  const close = useCallback(() => {
    setValue(replyStyle ?? "");
    setFailed(false);
    onClose();
  }, [replyStyle, onClose]);
  const save = useCallback(async () => {
    setSaving(true);
    setFailed(false);
    try {
      await updateReplyStyle({ replyStyle: value });
      onClose();
    } catch {
      setFailed(true);
    } finally {
      setSaving(false);
    }
  }, [updateReplyStyle, value, onClose]);

  return (
    <Modal open={open} onClose={close} aria-labelledby="replyStyleModal-title">
      {({ firstFocusableRef, lastFocusableRef }) => (
        <Card className={styles.root}>
          <Flex justifyContent="flex-end">
            <CardCloseButton onClick={close} ref={firstFocusableRef} />
          </Flex>
          <HorizontalGutter spacing={3}>
            <Localized id="narraltiv-replyStyle-title">
              <ModalHeader id="replyStyleModal-title">Reply style</ModalHeader>
            </Localized>
            <Localized id="narraltiv-replyStyle-description">
              <p className={styles.description}>
                Tone, salutation, signature, length. Leave empty for the default
                style.
              </p>
            </Localized>
            <Textarea
              className={styles.textarea}
              value={value}
              onChange={(e) => setValue(e.target.value)}
              maxLength={4000}
              rows={8}
              fullwidth
              data-testid="replyStyle-textarea"
            />
            {failed && (
              <Localized id="narraltiv-replyStyle-error">
                <p className={styles.error}>Could not save.</p>
              </Localized>
            )}
            <Flex justifyContent="flex-end" itemGutter="half">
              <Localized id="narraltiv-replyStyle-cancel">
                <Button variant="flat" color="mono" onClick={close}>
                  Cancel
                </Button>
              </Localized>
              <Localized id="narraltiv-replyStyle-save">
                <Button
                  color="mono"
                  onClick={save}
                  disabled={saving}
                  ref={lastFocusableRef}
                >
                  Save
                </Button>
              </Localized>
            </Flex>
          </HorizontalGutter>
        </Card>
      )}
    </Modal>
  );
};

export default ReplyStyleModal;
