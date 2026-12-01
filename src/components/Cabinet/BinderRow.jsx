// BinderRow.jsx
import Binder from "./Binder";

export default function BinderRow({paper}) {
  const items = new Array(paper).fill(0);

  return (
    <div
      style={{
        display: "flex",
        gap: "4px",
        marginTop: "8px",
        overflow: "hidden",
      }}
    >
      {items.map((_, i) => (
        <Binder key={i} />
      ))}
    </div>
  );
}