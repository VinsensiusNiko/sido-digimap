import Sidebar from "@/components/Sidebar";
import AppRoutes from "@/routes";

export default function App() {
  return (
    <div style={{ display: "flex" }}>
      <Sidebar />

      <div style={{ flex: 1 }}>
        <AppRoutes />
      </div>
    </div>
  );
}