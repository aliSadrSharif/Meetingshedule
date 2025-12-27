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
import { useMemo, useState, useCallback } from "react";
import { Button } from "./ui/button";
import Searchbar from "./Searchbar";

export function ModalContact() {
  const { data: contactMethods, isSuccess } = useContactMethods();
  const { setValue, watch } = useFormContext<MeetingFormValues>();

  const formContactMethodId = watch("contactMethod");

  const methods = useMemo(() => {
    return (
      contactMethods?.map((t) => ({
        id: String(t.id),
        label: t.label,
        icon: t.icon,
      })) ?? []
    );
  }, [contactMethods]);

  const [userPickedId, setUserPickedId] = useState<string>("");
  const [debouncedQuery, setDebouncedQuery] = useState<string>("");

  const pickedId = useMemo(() => {
    return userPickedId || formContactMethodId || methods[0]?.id || "";
  }, [userPickedId, formContactMethodId, methods]);

  const pickedLabel = useMemo(() => {
    return methods.find((m) => m.id === pickedId)?.label || "";
  }, [methods, pickedId]);

  const filteredMethods = useMemo(() => {
    const q = debouncedQuery.toLowerCase();
    if (!q) return methods;
    return methods.filter((m) => m.label.toLowerCase().includes(q));
  }, [methods, debouncedQuery]);

  const canChoose = Boolean(pickedId);

  const commitToForm = () => {
    if (!pickedId) return;

    const selected = methods.find((m) => m.id === pickedId);

    setValue("contactMethod", pickedId, {
      shouldValidate: true,
      shouldDirty: true,
      shouldTouch: true,
    });

    setValue("contactMethodLabel", selected?.label || "", {
      shouldDirty: true,
      shouldTouch: true,
    });

    setValue("contactValue", "", {
      shouldDirty: true,
      shouldTouch: true,
    });
  };

  const onDebouncedSearch = useCallback((value: string) => {
    setDebouncedQuery(value);
  }, []);

  return (
    <Dialog>
      <div>
        <DialogTrigger className="w-full h-full hover:cursor-pointer flex gap-1 text-xs items-center">
          {pickedLabel}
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

          <Searchbar
            placeholder="Search social media"
            debounceMs={500}
            onDebouncedChange={onDebouncedSearch}
            className="mt-2"
          />

          {isSuccess && (
            <>
              {filteredMethods.length === 0 ? (
                <div className="text-sm text-gray-500 px-2 py-3">
                  No results found.
                </div>
              ) : (
                <RadioGroup
                  value={pickedId}
                  onValueChange={setUserPickedId}
                  className="grid grid-cols-1 p-2 gap-2"
                >
                  {filteredMethods.map((method) => (
                    <div
                      key={method.id}
                      className="w-full md:mx-auto flex items-center flex-row-reverse justify-between"
                    >
                      <RadioGroupItem value={method.id} id={method.id} />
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
                          alt={method.label}
                          className="w-6 h-auto"
                        />
                        {method.label}
                      </label>
                    </div>
                  ))}
                </RadioGroup>
              )}
            </>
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
