import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { ChevronDown } from "lucide-react";
import { Separator } from "./ui/separator";
import type { MeetingFormValues } from "../schema/meeting";
import { useFormContext } from "react-hook-form";
import { useContactMethods } from "@/api/hooks/useContactMethods";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { useMemo, useState } from "react";
import { Button } from "./ui/button";

export function ModalContact() {
  const { data: contactMethods, isSuccess } = useContactMethods();
  const { setValue, watch } = useFormContext<MeetingFormValues>();
  const formContactMethod = watch("contactMethod");
  const methods = useMemo(() => {
    return (
      contactMethods?.map((t) => ({
        id: String(t.id),
        value: t.label,
        icon: t.icon,
      })) ?? []
    );
  }, [contactMethods]);

  const [userPicked, setUserPicked] = useState<string>("");

  const pickedMethod = useMemo(() => {
    return userPicked || formContactMethod || methods[0]?.value || "";
  }, [userPicked, formContactMethod, methods]);

  const canChoose = Boolean(pickedMethod);

  const commitToForm = () => {
    if (!pickedMethod) return;

    setValue("contactMethod", pickedMethod, {
      shouldValidate: true,
      shouldDirty: true,
      shouldTouch: true,
    });
    setValue("contactValue", "", {
      shouldDirty: true,
      shouldTouch: true,
    });
  };

  return (
    <Dialog>
      <div>
        <DialogTrigger className="w-full h-full hover:cursor-pointer flex gap-1 text-xs items-center">
          {pickedMethod}
          <ChevronDown />
        </DialogTrigger>

        <DialogContent className="bg-white">
          <DialogHeader className="items-start">
            <DialogTitle>Preferred Contact Method</DialogTitle>
            <DialogDescription className="text-sm md:text-md">
              Select your preferred contact method from the list.
            </DialogDescription>
          </DialogHeader>

          <Separator className="md:my-0 my-5" />

          {isSuccess && (
            <RadioGroup
              value={pickedMethod}
              onValueChange={setUserPicked}
              className="grid grid-cols-1 p-2 gap-2"
            >
              {methods.map((method) => (
                <div
                  key={method.id}
                  className="w-full md:mx-auto flex items-center flex-row-reverse justify-between"
                >
                  <RadioGroupItem value={method.value} id={method.id} />
                  <label
                    htmlFor={method.id}
                    className="
                    flex items-center gap-3 rounded-md w-full px-4 py-2
                    text-black cursor-pointer transition
                    hover:bg-muted
                  "
                  >
                    <img
                      src={method.icon}
                      alt={method.value}
                      className="w-6 h-auto"
                    />
                    {method.value}
                  </label>
                </div>
              ))}
            </RadioGroup>
          )}

          <footer className="w-full flex justify-center">
            <DialogClose asChild>
              <Button
                type="button"
                className="md:w-60 w-full h-10"
                onClick={commitToForm}
                disabled={!canChoose}
              >
                choose
              </Button>
            </DialogClose>
          </footer>
        </DialogContent>
      </div>
    </Dialog>
  );
}
