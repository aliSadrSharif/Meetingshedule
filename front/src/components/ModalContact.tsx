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

export function ModalContact() {
  return (
    <Dialog>
      <div>
        <DialogTrigger className="w-full h-full hover:cursor-pointer">
          <ChevronDown />
        </DialogTrigger>
        <DialogContent className=" bg-white">
          <DialogHeader>
            <DialogTitle></DialogTitle>
            <DialogDescription></DialogDescription>
          </DialogHeader>

          <DialogFooter>
            <DialogClose asChild></DialogClose>
          </DialogFooter>
        </DialogContent>
      </div>
    </Dialog>
  );
}
