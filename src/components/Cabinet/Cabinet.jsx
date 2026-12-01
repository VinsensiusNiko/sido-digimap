// Cabinet.jsx
import Section from "./Section";
import bg from "@/assets/background_01.jpg";

const sections = [
  { title: "DATA KARYAWAN", color: "#7bed9f", paper: 6 },
  { title: "DATA PRODUKSI", color: "#facc15", paper: 4 },
  { title: "LAPORAN PENCAPAIAN", color: "#e5e7eb", paper: 10 },
  { title: "LAYOUT RUANGAN", color: "#7bed9f", paper: 12 },
  { title: "NOTULEN RAPAT", color: "#facc15", paper: 8 },
  { title: "LAIN-LAIN", color: "#e5e7eb", paper: 12 },
];

export default function Cabinet() {
  return (
    <div
      style={{
        // background: "linear-gradient(#8b5a2b, #6e4621)",
        backgroundImage: `url(${bg})`,
        padding: "16px",
        borderRadius: "12px",
        boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
      }}
    >
      <h2 style={{ textAlign: "center", color: "#fff", marginBottom: "16px" }}>
        LEMARI ARSIP UTAMA
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "16px",
        }}
      >
        {sections.map((sec, i) => (
          <Section key={i} data={sec} />
        ))}
      </div>
    </div>
  );
}