import type { GridColDef } from "@mui/x-data-grid";
import "./add.scss";
import { useMutation } from "@tanstack/react-query";
import { queryClient } from "../../App";

interface AddUserProps {
  slug: string;
  columns: GridColDef[];
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

export default function Add({ slug, columns, setOpen }: AddUserProps) {
  const mutation = useMutation({
    mutationFn: (newItem: Record<string, any>) => {
      return fetch(`http://localhost:8800/api/${slug}s`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newItem),
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [`${slug}s`] });
      setOpen(false);
    },
  });

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());

    mutation.mutate({ id: Math.floor(Math.random() * 10000), ...data });
  };

  return (
    <div className="add">
      <div className="modal">
        <span onClick={() => setOpen(false)} className="close">
          X
        </span>
        <h1>Add new {slug}</h1>
        <form onSubmit={handleSubmit}>
          {columns
            .filter((item) => item.field !== "id" && item.field !== "img")
            .map((column) => (
              <div className="item">
                <label htmlFor={column.headerName}>{column.headerName}</label>
                <input
                  name={column.field}
                  type={column.type}
                  placeholder={column.field}
                />
              </div>
            ))}
          <button type="submit">Send</button>
        </form>
      </div>
    </div>
  );
}
