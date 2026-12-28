"use client";

import { useId, useState } from "react";
import { CheckCircle2, Copy, MessageSquarePlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Modal } from "@/components/ui/modal";
import { cn, FOCUS_RING } from "@/lib/utils";

const MAX_DETAILS_LENGTH = 300;

interface MedicineRequestDialogProps {
  initialMedicineName: string;
}

function buildRequestText(values: {
  medicineName: string;
  strengthOrComposition: string;
  additionalDetails: string;
}): string {
  const lines = [
    "Medicine request (demo catalogue)",
    `Medicine name: ${values.medicineName.trim()}`,
  ];

  const strength = values.strengthOrComposition.trim();
  if (strength) {
    lines.push(`Strength / composition: ${strength}`);
  }

  const details = values.additionalDetails.trim();
  if (details) {
    lines.push(`Additional details: ${details}`);
  }

  lines.push("", "Note: Prepared in the BrightKiln PharmaCare demo. Not sent to a pharmacy.");
  return lines.join("\n");
}

type CopyStatus = "idle" | "copied" | "failed";

export function MedicineRequestDialog({ initialMedicineName }: MedicineRequestDialogProps) {
  const [open, setOpen] = useState(false);
  const [medicineName, setMedicineName] = useState(initialMedicineName);
  const [strengthOrComposition, setStrengthOrComposition] = useState("");
  const [additionalDetails, setAdditionalDetails] = useState("");
  const [nameError, setNameError] = useState<string | undefined>();
  const [copyStatus, setCopyStatus] = useState<CopyStatus>("idle");
  const [copyMessage, setCopyMessage] = useState<string | null>(null);
  const statusId = useId();

  const requestPreview = buildRequestText({ medicineName, strengthOrComposition, additionalDetails });

  function resetFeedback() {
    setCopyStatus("idle");
    setCopyMessage(null);
  }

  function openDialog() {
    setMedicineName(initialMedicineName);
    setStrengthOrComposition("");
    setAdditionalDetails("");
    setNameError(undefined);
    resetFeedback();
    setOpen(true);
  }

  function closeDialog() {
    setOpen(false);
    setNameError(undefined);
    resetFeedback();
  }

  async function handleCopyRequestDetails() {
    const trimmedName = medicineName.trim();
    if (!trimmedName) {
      setNameError("Enter the medicine name before copying request details.");
      setCopyStatus("idle");
      setCopyMessage(null);
      return;
    }

    setNameError(undefined);
    const text = buildRequestText({ medicineName: trimmedName, strengthOrComposition, additionalDetails });

    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error("Clipboard API unavailable");
      }
      await navigator.clipboard.writeText(text);
      setCopyStatus("copied");
      setCopyMessage("Request details copied. They have not been sent to a pharmacy.");
    } catch {
      setCopyStatus("failed");
      setCopyMessage(
        "Could not copy automatically. The request details are shown below so you can copy them manually. They have not been sent to a pharmacy.",
      );
    }
  }

  return (
    <>
      <Button type="button" variant="primary" onClick={openDialog} leftIcon={<MessageSquarePlus className="h-4 w-4" />}>
        Request This Medicine
      </Button>

      <Modal
        open={open}
        onClose={closeDialog}
        title="Request a Medicine"
        description="We could not find a matching entry in this demo catalogue. You can prepare a medicine request message below."
        size="md"
      >
        <div className="space-y-4">
          <p className="text-sm leading-relaxed text-muted">
            This is a demo-only request helper. Copying details does not send a request to a pharmacy and does not place an order.
          </p>

          <Input
            label="Medicine name"
            required
            value={medicineName}
            onChange={(event) => {
              setMedicineName(event.target.value);
              if (nameError) setNameError(undefined);
              resetFeedback();
            }}
            placeholder="Enter medicine name"
            autoComplete="off"
            error={nameError}
            maxLength={120}
          />

          <Input
            label="Strength or composition"
            value={strengthOrComposition}
            onChange={(event) => {
              setStrengthOrComposition(event.target.value);
              resetFeedback();
            }}
            placeholder="Optional, e.g. 500 mg or salt name"
            autoComplete="off"
            helperText="Optional. Plain text only."
            maxLength={120}
          />

          <div className="flex w-full flex-col gap-1.5">
            <label htmlFor={`${statusId}-details`} className="text-sm font-medium text-foreground">
              Additional details <span className="font-normal text-muted">(optional)</span>
            </label>
            <textarea
              id={`${statusId}-details`}
              value={additionalDetails}
              onChange={(event) => {
                setAdditionalDetails(event.target.value);
                resetFeedback();
              }}
              placeholder="Optional details, such as preferred pack type"
              maxLength={MAX_DETAILS_LENGTH}
              rows={4}
              className={cn(
                "min-h-[112px] w-full resize-y rounded-xl border border-border bg-surface px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted/80 transition-colors duration-150 hover:border-border-strong",
                FOCUS_RING,
              )}
            />
            <div className="flex items-center justify-between gap-3">
              <p className="text-xs text-muted">Optional. Do not include personal or health information.</p>
              <p className="shrink-0 text-xs text-muted" aria-live="polite">
                {additionalDetails.length}/{MAX_DETAILS_LENGTH}
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-border bg-background p-3">
            <p className="text-xs font-semibold text-foreground">Request details preview</p>
            <pre className="mt-2 whitespace-pre-wrap break-words font-sans text-xs leading-relaxed text-muted">
              {requestPreview}
            </pre>
          </div>

          <div className="flex flex-col gap-3 border-t border-border pt-4 sm:flex-row sm:items-center">
            <Button type="button" variant="primary" onClick={handleCopyRequestDetails} leftIcon={<Copy className="h-4 w-4" />}>
              Copy Request Details
            </Button>
            <Button type="button" variant="outline" onClick={closeDialog}>
              Close
            </Button>
          </div>

          <div aria-live="polite" className="min-h-6">
            {copyMessage ? (
              <p
                className={cn(
                  "flex items-start gap-2 text-sm leading-relaxed",
                  copyStatus === "copied" ? "text-secondary" : "text-muted",
                )}
              >
                {copyStatus === "copied" ? (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                ) : null}
                <span>{copyMessage}</span>
              </p>
            ) : null}
          </div>

          {copyStatus === "failed" ? (
            <div className="rounded-xl border border-border bg-surface p-3">
              <label htmlFor={`${statusId}-manual-copy`} className="block text-xs font-medium text-foreground">
                Manual copy text
              </label>
              <textarea
                id={`${statusId}-manual-copy`}
                readOnly
                value={requestPreview}
                rows={5}
                className={cn(
                  "mt-2 w-full rounded-lg border border-border bg-background px-3 py-2 text-xs leading-relaxed text-foreground",
                  FOCUS_RING,
                )}
                onFocus={(event) => event.currentTarget.select()}
              />
            </div>
          ) : null}
        </div>
      </Modal>
    </>
  );
}
