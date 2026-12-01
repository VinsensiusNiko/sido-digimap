// Section.jsx
import BinderRow from "./BinderRow";

export default function Section({ data }) {
  return (
    <div
      style={{
        background: "#3f2a1d",
        borderRadius: "8px",
        padding: "8px",
      }}
    >
      {/* Title */}
      <div
        style={{
          background: data.color,
          padding: "8px",
          borderRadius: "6px",
          fontWeight: "bold",
          textAlign: "center",
        }}
      >
        {data.title}
      </div>

      {/* Binder */}
      <BinderRow paper={data.paper}/>

      {/* Action */}
      <div style={{ display: "flex", gap: "8px", marginTop: "8px" }}>
        <button>Buka Arsip</button>
        {/* <button>Unduh PDF</button> */}
      </div>
    </div>
  );
}