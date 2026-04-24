import type { GridColDef } from "@mui/x-data-grid";
import "./add.scss";

interface AddUserProps {
  slug: string;
  columns: GridColDef[];
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

export default function Add({ slug, columns, setOpen }: AddUserProps) {
  const handleSubmit = (e) => {
    e.preventDefault();

    // api call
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
                  name={column.headerName}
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
