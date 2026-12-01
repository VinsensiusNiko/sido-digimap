export default function Binder() {
  return (
    <div
      className="binder"
      style={{
        width: "25px",
        height: "90px",
        background: "#f5f5dc",
        borderRadius: "2px",
        position: "relative",
        boxShadow: "inset 0 0 2px rgba(0,0,0,0.2)",
        transition: "0.2s",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: "10px",
          left: "2px",
          right: "2px",
          height: "20px",
          background: "#ddd",
          borderRadius: "2px",
        }}
      />
      {/* lubang binder */}
      <div
        style={{
          width: "6px",
          height: "6px",
          borderRadius: "50%",
          background: "#333",
          position: "absolute",
          bottom: "6px",
          left: "50%",
          transform: "translateX(-50%)",
        }}
      />
    </div>
  );
}