import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { ChevronDown } from "lucide-react";
import { Calendar } from "./ui/calendar";
import { useState } from "react";

export function ModalDate() {
  const [date, setDate] = useState<Date | undefined>(new Date());

  return (
    <Dialog>
      <div>
        <DialogTrigger className="w-full hover:cursor-pointer">
          <div className="rounded-md flex justify-between border border-gray-300 px-3 py-2 text-sm text-gray-500 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200">
            Select Date & Time
            <ChevronDown />
          </div>
        </DialogTrigger>
        <DialogContent className=" bg-white">
          <DialogHeader className="items-start">
            <DialogTitle>Preferred Time</DialogTitle>
            <DialogDescription className="text-sm md:text-md">
              Select when you'd like the agent to get in touch.
            </DialogDescription>
          </DialogHeader>
          <div className="bg-amber-500 h-full">
            <Calendar
              mode="single"
              selected={date}
              onSelect={setDate}
              className="h-full min-h-80"
              classNames={{
                today: ``,
                selected: "text-white",
                chevron: `text-primary`,
              }}
              captionLayout="label"
            />
          </div>
          <DialogFooter>
            <DialogClose asChild></DialogClose>
          </DialogFooter>
        </DialogContent>
      </div>
    </Dialog>
  );
}
