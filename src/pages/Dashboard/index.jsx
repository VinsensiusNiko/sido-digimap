import Header from "@/components/Header";
import "./styles.scss";
import Cabinet from "@/components/Cabinet/Cabinet";

export default function Dashboard() {
  return (
    <div className="dashboard-page">
      <Header/>
      <Cabinet/>
    </div>
  );
}