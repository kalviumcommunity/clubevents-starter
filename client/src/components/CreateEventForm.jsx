import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createEvent } from "../api/events.js";

export default function CreateEventForm() {
  const [title, setTitle] = useState("");
  const [capacity, setCapacity] = useState("");
  const queryClient = useQueryClient();

  // TODO Task 3b: create a mutation with useMutation.
//   mutationFn: createEvent
//   onSuccess: invalidate the ["events"] query with queryClient.invalidateQueries,
//              then clear the title and capacity fields
  const mutation = { mutate: () => {}, isPending: false, isError: false };

  function handleSubmit(e) {
    e.preventDefault();
    mutation.mutate({ title, capacity: Number(capacity) });
  }

  return (
    <form onSubmit={handleSubmit}>
      <input placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} />
      <input placeholder="Capacity" value={capacity} onChange={(e) => setCapacity(e.target.value)} />
      <button type="submit" disabled={mutation.isPending}>
        {mutation.isPending ? "Saving..." : "Create event"}
      </button>
      {mutation.isError && <p role="alert">Could not create the event</p>}
    </form>
  );
}
