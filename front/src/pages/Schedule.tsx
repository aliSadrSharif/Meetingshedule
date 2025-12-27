import { useParams } from "react-router";
import Form from "../components/Form";

export default function Schedule() {
  const { id } = useParams();

  return <Form meetingId={id} />;
}
