import { useQuery } from "@tanstack/react-query";
import apiClient from "./api/apiClient.js";
import CreateEventForm from "./components/CreateEventForm.jsx";

export default function App() {
  const { data, isPending } = useQuery({
    queryKey: ["events"],
    queryFn: () => apiClient.get("/events?limit=20").then((res) => res.data),
  });

  return (
    <main>
      <h1>ClubEvents</h1>
      <CreateEventForm />
      {isPending ? <p>Loading...</p> : (
        <ul>
          {data.data.map((e) => (
            <li key={e.id}>{e.title} ({e.seatsTaken}/{e.capacity})</li>
          ))}
        </ul>
      )}
    </main>
  );
}
