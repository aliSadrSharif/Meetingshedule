import * as React from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { Drawer as DrawerPrimitive } from "vaul";
import { cn } from "@/lib/utils";
import { useIsBelowSm } from "./dialog-hooks";

type DialogRootProps = React.ComponentProps<typeof DialogPrimitive.Root> &
  React.ComponentProps<typeof DrawerPrimitive.Root>;
type DialogTriggerProps =
  | React.ComponentProps<typeof DialogPrimitive.Trigger>
  | React.ComponentProps<typeof DrawerPrimitive.Trigger>;
type DialogPortalProps =
  | React.ComponentProps<typeof DialogPrimitive.Portal>
  | React.ComponentProps<typeof DrawerPrimitive.Portal>;
type DialogCloseProps =
  | React.ComponentProps<typeof DialogPrimitive.Close>
  | React.ComponentProps<typeof DrawerPrimitive.Close>;
type DialogOverlayProps =
  | React.ComponentProps<typeof DialogPrimitive.Overlay>
  | React.ComponentProps<typeof DrawerPrimitive.Overlay>;
type DialogContentProps = (React.ComponentProps<
  typeof DialogPrimitive.Content
> &
  React.ComponentProps<typeof DrawerPrimitive.Content>) & {
  showCloseButton?: boolean;
};
type DialogTitleProps =
  | React.ComponentProps<typeof DialogPrimitive.Title>
  | React.ComponentProps<typeof DrawerPrimitive.Title>;
type DialogDescriptionProps =
  | React.ComponentProps<typeof DialogPrimitive.Description>
  | React.ComponentProps<typeof DrawerPrimitive.Description>;

type ResponsiveCtxValue = { isDrawer: boolean };
const ResponsiveCtx = React.createContext<ResponsiveCtxValue | null>(null);
function useMode() {
  const ctx = React.useContext(ResponsiveCtx);
  if (!ctx) throw new Error("Dialog components must be used within <Dialog />");
  return ctx;
}

function Dialog({ children, ...props }: DialogRootProps) {
  const isDrawer = useIsBelowSm();

  const RootComp = (
    isDrawer ? DrawerPrimitive.Root : DialogPrimitive.Root
  ) as React.ComponentType<DialogRootProps>;

  return (
    <ResponsiveCtx.Provider value={{ isDrawer }}>
      <RootComp data-slot="dialog" {...props}>
        {children}
      </RootComp>
    </ResponsiveCtx.Provider>
  );
}

function DialogTrigger(props: DialogTriggerProps) {
  const { isDrawer } = useMode();
  const Comp = (
    isDrawer ? DrawerPrimitive.Trigger : DialogPrimitive.Trigger
  ) as React.ComponentType<DialogTriggerProps>;
  return <Comp data-slot="dialog-trigger" {...props} />;
}

function DialogPortal(props: DialogPortalProps) {
  const { isDrawer } = useMode();
  const Comp = (
    isDrawer ? DrawerPrimitive.Portal : DialogPrimitive.Portal
  ) as React.ComponentType<DialogPortalProps>;
  return <Comp data-slot="dialog-portal" {...props} />;
}

function DialogClose(props: DialogCloseProps) {
  const { isDrawer } = useMode();
  const Comp = (
    isDrawer ? DrawerPrimitive.Close : DialogPrimitive.Close
  ) as React.ComponentType<DialogCloseProps>;
  return <Comp data-slot="dialog-close" {...props} />;
}

function DialogOverlay(props: DialogOverlayProps) {
  const { isDrawer } = useMode();
  const Comp = (
    isDrawer ? DrawerPrimitive.Overlay : DialogPrimitive.Overlay
  ) as React.ComponentType<DialogOverlayProps>;

  const { className, ...rest } = props;

  return (
    <Comp
      data-slot="dialog-overlay"
      className={cn(
        "fixed inset-0 z-50 bg-black/40 backdrop-blur-xs",
        "data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0",
        className
      )}
      {...rest}
    />
  );
}

function DialogContent({
  className,
  children,
  showCloseButton = true,
  ...props
}: DialogContentProps) {
  const { isDrawer } = useMode();

  if (isDrawer) {
    return (
      <DialogPortal data-slot="dialog-portal">
        <DialogOverlay />
        <DrawerPrimitive.Content
          data-slot="drawer-content"
          className={cn(
            "group/drawer-content bg-background fixed z-50 flex h-[90vh] flex-col",
            "inset-x-0 bottom-0 max-h-[80vh] rounded-t-lg border-t md:max-w-md", // bottom drawer default
            "data-[vaul-drawer-direction=bottom]:inset-x-0 data-[vaul-drawer-direction=bottom]:bottom-0 data-[vaul-drawer-direction=bottom]:max-h-[95vh] data-[vaul-drawer-direction=bottom]:rounded-t-lg data-[vaul-drawer-direction=bottom]:border-t",
            className
          )}
          {...props}
        >
          <div className="bg-slate-300 shadow-2xl mx-auto mt-4 h-2 w-[100px] shrink-0 rounded-full" />
          <div className="p-6 h-full">{children}</div>

          {showCloseButton && (
            <DrawerPrimitive.Close
              data-slot="dialog-close"
              className="absolute right-4 top-4 rounded-xs opacity-70 transition-opacity hover:opacity-100 focus:outline-hidden"
            >
              <span className="sr-only">Close</span>
            </DrawerPrimitive.Close>
          )}

          <DialogTitle className="sr-only">مودال</DialogTitle>
          <DialogDescription className="sr-only">
            توضیحات مودال
          </DialogDescription>
        </DrawerPrimitive.Content>
      </DialogPortal>
    );
  }

  return (
    <DialogPortal data-slot="dialog-portal">
      <DialogOverlay />
      <DialogPrimitive.Content
        data-slot="dialog-content"
        className={cn(
          "bg-background fixed top-[50%] left-[50%] z-50 grid w-full max-w-[calc(100%-2rem)] translate-x-[-50%] translate-y-[-50%] gap-4 rounded-lg border p-6 shadow-lg duration-200 md:max-w-lg",
          "data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95",
          className
        )}
        {...props}
      >
        {children}
        <DialogTitle className="sr-only">مودال</DialogTitle>
        <DialogDescription className="sr-only">توضیحات مودال</DialogDescription>
      </DialogPrimitive.Content>
    </DialogPortal>
  );
}

function DialogHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      dir="rtl"
      data-slot="dialog-header"
      className={cn("flex flex-col gap-2 text-center md:text-left", className)}
      {...props}
    />
  );
}

function DialogFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      dir="rtl"
      data-slot="dialog-footer"
      className={cn(
        "flex flex-col-reverse gap-2 md:flex-row md:justify-end",
        className
      )}
      {...props}
    />
  );
}

function DialogTitle(props: DialogTitleProps) {
  const { isDrawer } = useMode();
  const { className, ...rest } = props;
  const Comp = (
    isDrawer ? DrawerPrimitive.Title : DialogPrimitive.Title
  ) as React.ComponentType<DialogTitleProps>;

  return (
    <Comp
      data-slot="dialog-title"
      className={cn(
        isDrawer
          ? "text-foreground font-semibold"
          : "text-lg leading-none font-semibold",
        className
      )}
      {...rest}
    />
  );
}

function DialogDescription(props: DialogDescriptionProps) {
  const { isDrawer } = useMode();
  const { className, ...rest } = props;
  const Comp = (
    isDrawer ? DrawerPrimitive.Description : DialogPrimitive.Description
  ) as React.ComponentType<DialogDescriptionProps>;

  return (
    <Comp
      data-slot="dialog-description"
      className={cn(
        isDrawer
          ? "text-muted-foreground text-md"
          : "text-muted-foreground text-md",
        className
      )}
      {...rest}
    />
  );
}

export {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
};
