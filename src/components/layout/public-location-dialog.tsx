"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import { DEMO_NOTICE } from "@/lib/constants";

export interface PublicLocationDialogProps {
  open: boolean;
  onClose: () => void;
}

/** Explicit placeholder dialog for store location until verified details are supplied. */
export function PublicLocationDialog({ open, onClose }: PublicLocationDialogProps) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      size="sm"
      title="Store location"
      description="Location details are not available yet."
      footer={
        <Button variant="outline" onClick={onClose}>
          Close
        </Button>
      }
    >
      <div className="flex flex-col gap-3">
        <Badge variant="warning" dot>
          Demo placeholder
        </Badge>
        <p className="text-sm leading-relaxed text-foreground">
          Store location details will be added after verification.
        </p>
        <p className="text-xs leading-relaxed text-muted">{DEMO_NOTICE}</p>
      </div>
    </Modal>
  );
}
