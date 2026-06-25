import { useFindAllSuspense } from "../../hooks/useLogQueries";

export default function ListPageComponent() {
  const { data } = useFindAllSuspense();

  console.log(data);
  return <div>here in the logs</div>;
}
