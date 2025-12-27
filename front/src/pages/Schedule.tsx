import { useParams } from "react-router";
import Layout from "../layout/Layout";
import Form from "../components/Form";

export default function Schedule() {
  const { id } = useParams();

  return (
    <Layout>
      <Form meetingId={id} />
    </Layout>
  );
}
