import { useEffect, useState } from "react";
import { useFindAll, useFindAllSuspense } from "../../hooks/useLogQueries";

export default function ListPageComponent() {
  const { data, refetch } = useFindAllSuspense();

  console.log('🔵 LogsPage rendering', typeof window !== 'undefined' ? 'CLIENT' : 'SERVER');
  
  // Try a simple useState
  const [count, setCount] = useState(0);
  console.log('🔵 useState works:', count);
  
  useEffect(() => {
    console.log('🟢 useEffect ran on client!');
    document.title = 'Logs Page';
  }, []);  
  return (

    <div>
      here in the wow wow{" "}
      <button
      className="bg-red-500"
        onClick={() => {
          console.log('here')
          refetch();
        }}
      >
        click to refetch
      </button>{" "}
    </div>
  );
}
