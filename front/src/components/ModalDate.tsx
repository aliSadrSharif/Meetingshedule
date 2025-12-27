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
import { Calendar } from "./ui/calendar";
import { useEffect, useMemo, useState } from "react";
import { Separator } from "./ui/separator";
import { Button } from "./ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useFormContext } from "react-hook-form";
import type { MeetingFormValues } from "../schema/meeting";
import {
  formatDate,
  formatLogLabel,
  formatTimeLabel,
  parseToDate,
} from "@/lib/helpers";
import { useScheduleTimes } from "@/api/hooks/useScheduleTimes";

export function ModalDate() {
  const { setValue, watch } = useFormContext<MeetingFormValues>();
  const { data: scheduleTimesRes, isError, isSuccess } = useScheduleTimes();

  const timeSlots = useMemo(() => {
    return (
      scheduleTimesRes?.map((t) => ({
        id: String(t.id),
        label: t.label,
      })) ?? []
    );
  }, [scheduleTimesRes]);

  const formDate = watch("scheduleDate");
  const formTimeId = watch("scheduleTime");

  const [pickedDate, setPickedDate] = useState<Date | undefined>(() =>
    parseToDate(formDate)
  );

  const [pickedTimeId, setPickedTimeId] = useState<string>(
    () => formTimeId || ""
  );

  useEffect(() => {
    setPickedDate(parseToDate(formDate));
  }, [formDate]);

  useEffect(() => {
    setPickedTimeId(formTimeId || "");
  }, [formTimeId]);

  const pickedTimeLabel = useMemo(() => {
    return timeSlots.find((t) => t.id === pickedTimeId)?.label || "";
  }, [timeSlots, pickedTimeId]);

  const safePickedDate = useMemo(() => {
    if (!pickedDate) return undefined;
    return Number.isNaN(pickedDate.getTime()) ? undefined : pickedDate;
  }, [pickedDate]);

  const dateResult = useMemo(() => {
    return formatLogLabel(safePickedDate, pickedTimeLabel);
  }, [safePickedDate, pickedTimeLabel]);

  const canChoose = Boolean(safePickedDate) && Boolean(pickedTimeId);

  const commitToForm = () => {
    if (!safePickedDate || !pickedTimeId) return;

    setValue("scheduleDate", safePickedDate.toISOString(), {
      shouldValidate: true,
      shouldDirty: true,
      shouldTouch: true,
    });

    setValue("scheduleTime", pickedTimeId, {
      shouldValidate: true,
      shouldDirty: true,
      shouldTouch: true,
    });
  };

  return (
    <Dialog>
      <div>
        <DialogTrigger className="w-full hover:cursor-pointer" type="button">
          <div className="rounded-md flex justify-between border border-gray-300 px-3 py-1 text-sm text-gray-500 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200">
            {!dateResult ? "Select Date & Time" : dateResult}
            <ChevronDown />
          </div>
        </DialogTrigger>

        <DialogContent className="bg-white w-full">
          <DialogHeader className="items-start">
            <DialogTitle>Preferred Time</DialogTitle>
            <DialogDescription className="text-sm md:text-md">
              Select when you'd like the agent to get in touch.
            </DialogDescription>
          </DialogHeader>

          <Separator className="md:mt-0 mt-5" />

          <div className="md:h-full py-2 h-fit overflow-y-auto w-full flex flex-col md:flex-row">
            <Calendar
              mode="single"
              selected={safePickedDate}
              onSelect={setPickedDate}
              className="md:h-full h-10/12 mx-auto overflow-y-auto w-10/12 md:w-7/12 md:min-h-80"
              classNames={{
                today: ``,
                selected: "text-white",
                chevron: `text-primary`,
              }}
              captionLayout="label"
            />

            <Separator orientation="vertical" className="hidden md:block" />
            <Separator className="md:hidden" />

            <div className="md:w-5/12 w-10/12 mx-auto overflow-y-auto h-5/12 md:h-full">
              <p className="w-full text-center py-4">
                {safePickedDate
                  ? "free slots on " + formatDate(safePickedDate)
                  : "Select Date & Time"}
              </p>

              {isSuccess && (
                <RadioGroup
                  value={pickedTimeId}
                  onValueChange={setPickedTimeId}
                  className="grid md:grid-cols-1 p-2 grid-cols-2 gap-2"
                >
                  {timeSlots.map((slot) => (
                    <div key={slot.id} className="md:w-2/3 md:mx-auto">
                      <RadioGroupItem
                        value={slot.id}
                        id={slot.id}
                        className="peer sr-only"
                      />
                      <label
                        htmlFor={slot.id}
                        className="
                          flex items-center justify-center gap-3 rounded-md border bg-white px-4 py-2
                          text-black cursor-pointer transition
                          hover:bg-muted
                          peer-data-[state=checked]:border-primary/30
                          peer-data-[state=checked]:ring-2
                          peer-data-[state=checked]:ring-offset-2
                          peer-data-[state=checked]:ring-primary/80
                        "
                      >
                        {formatTimeLabel(slot.label)}
                      </label>
                    </div>
                  ))}
                </RadioGroup>
              )}

              {isError && "couldn't be reached"}
              {!scheduleTimesRes && "no time available for today"}
            </div>
          </div>

          <Separator className="hidden md:block" />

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
