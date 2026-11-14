import type { ReactNode } from "react";

import { XIcon } from "lucide-react";
import { Close, Content, Overlay, Portal, Root, Title, Trigger } from "radix-ui/dialog";

import { Button } from "@/components/base/button";

import { cn } from "@/shared/utils";

interface IDialogProps {
  dialogTitle: string;
  trigger: {
    buttonElement: ReactNode;
    classNames?: string;
  };
  content: {
    element: ReactNode;
    classNames?: string;
  };
}

export function Dialog({ dialogTitle, trigger, content }: IDialogProps) {
  return (
    <Root data-slot="dialog">
      <Trigger data-slot="dialog-trigger" className={cn(trigger.classNames)} asChild>
        {trigger.buttonElement}
      </Trigger>

      <Portal data-slot="dialog-portal">
        <Overlay
          data-slot="dialog-overlay"
          className={cn(
            "bg-felt-shadow/75 fixed inset-0 z-50 backdrop-blur-sm",
            "data-[state=closed]:animate-[fade-out_150ms_ease-in-out] data-[state=open]:animate-[fade-in_150ms_ease-in-out]",
          )}
        />

        <Content
          data-slot="dialog-content"
          className={cn(
            "border-border bg-header fixed top-1/2 left-1/2 z-50 flex max-h-[min(85vh,48rem)] w-[min(92vw,50rem)] -translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden rounded-xl border text-[#d8e5dc] shadow-[0_24px_80px_#00000060] outline-none",
            "data-[state=closed]:animate-[fade-out_150ms_ease-in-out] data-[state=open]:animate-[fade-in_150ms_ease-in-out]",
          )}>
          <div className="bg-header flex shrink-0 items-center justify-between gap-4 border-b border-[#d8e5dc26] py-4 pr-4 pl-6">
            <Title data-slot="dialog-title" className="text-lg font-semibold tracking-tight text-[#f4f1e8]">
              {dialogTitle}
            </Title>

            <Close data-slot="dialog-close" asChild>
              <Button aria-label="Close dialog" className="size-7 p-0">
                <XIcon className="size-4" />
                <span className="sr-only">Close</span>
              </Button>
            </Close>
          </div>

          <div
            className={cn(
              "min-h-0 overflow-y-auto overscroll-contain px-6 py-5 text-sm leading-7 text-[#d8e5dc]",
              content.classNames,
            )}>
            {content.element}
          </div>
        </Content>
      </Portal>
    </Root>
  );
}
