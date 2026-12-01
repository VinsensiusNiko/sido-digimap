import logo from "@/assets/logo_sido.png";

export default function Header() {
  return (
    <header
      style={{
        height: "70px",
        backgroundColor: "#ffffff",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 24px",
        boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
        position: "sticky",
        top: 0,
        zIndex: 10
      }}
    >
      {/* kiri */}
      <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
        <img src={logo} alt="logo" style={{ height: "40px" }} />
        <h1 style={{ fontSize: "18px", fontWeight: "600" }}>
          Arsip Digital
        </h1>
      </div>

      {/* kanan (toolbar) */}
      <div style={{ display: "flex", gap: "16px" }}>
        <button>Dashboard</button>
        <button>Data PR</button>
        <button>Laporan</button>
      </div>
    </header>
  );
}