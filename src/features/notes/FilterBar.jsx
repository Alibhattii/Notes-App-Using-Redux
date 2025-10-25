import { useDispatch, useSelector } from "react-redux";
import { setSearch, setFilterTag } from "./notesSlice";
import "./Notes.css";

export default function FilterBar() {
  const dispatch = useDispatch();
  const { search, filterTag } = useSelector((state) => state.notes);

  return (
    <div className="filter-bar">
      <input
        type="text"
        value={search}
        placeholder="Search notes..."
        onChange={(e) => dispatch(setSearch(e.target.value))}
      />
      <select
        value={filterTag}
        onChange={(e) => dispatch(setFilterTag(e.target.value))}
      >
        <option>All</option>
        <option>General</option>
        <option>Work</option>
        <option>Personal</option>
        <option>Study</option>
      </select>
    </div>
  );
}
