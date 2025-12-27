import { useNavigate, useParams } from "react-router";
import Layout from "../layout/Layout";
import { Button } from "../components/ui/button";
import { useMeeting } from "@/api/hooks/useMeeting";
import { CircleCheck } from "lucide-react";
import { motion } from "motion/react";
import { container, iconWrap, item, ringPulse } from "@/lib/motions";

export default function Status() {
  const navigate = useNavigate();
  const { id } = useParams();

  const { data: meeting, isLoading, isError } = useMeeting(id);

  const name = meeting ? `${meeting.firstName} ${meeting.lastName}` : undefined;

  return (
    <Layout name={name}>
      <motion.div
        className="w-full flex flex-col gap-4 justify-center items-center"
        variants={container}
        initial="hidden"
        animate="show"
      >
        <motion.div variants={item} className="relative">
          <motion.div
            variants={ringPulse}
            className="absolute inset-0 rounded-full bg-primary/20"
          />

          <motion.div
            variants={iconWrap}
            className="w-12 h-12 rounded-full bg-primary/30 flex items-center justify-center relative"
          >
            <CircleCheck className="text-primary" />
          </motion.div>
        </motion.div>

        {isLoading && (
          <motion.div
            variants={item}
            className="rounded-md border px-3 py-2 text-sm text-gray-700"
          >
            Loading status...
          </motion.div>
        )}

        {isError && (
          <motion.div
            variants={item}
            className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700"
          >
            Could not load meeting status.
          </motion.div>
        )}

        {!isLoading && !isError && (
          <motion.div
            variants={item}
            className="px-3 py-3 text-2xl font-bold text-center"
          >
            Meeting Created
          </motion.div>
        )}

        <motion.div variants={item} className="flex gap-2 mt-2 justify-center">
          <Button
            className="w-fit h-10 bg-white text-slate-500 border shadow-sm"
            onClick={() => navigate(`/schedule`)}
            variant="outline"
          >
            Add New One
          </Button>

          <Button
            className="w-fit h-10 bg-white text-primary border border-primary shadow-sm hover:text-white"
            onClick={() => navigate(`/schedule/${id}`)}
            disabled={!id}
          >
            Edit meeting
          </Button>
        </motion.div>
      </motion.div>
    </Layout>
  );
}
