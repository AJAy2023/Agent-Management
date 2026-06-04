import DashboardLayout from "../Layouts/DashboardLayout";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const navigate = useNavigate();

  return (
    <DashboardLayout>
      <h1 className="text-4xl font-bold mb-8">
        Dashboard
      </h1>

      <div className="grid grid-cols-3 gap-6">

        <div
          onClick={() => navigate("/agents")}
          className="
          cursor-pointer
          p-6
          border
          rounded-xl
          shadow
          hover:shadow-xl
          hover:-translate-y-1
          transition
          "
        >
          <h2 className="text-xl font-semibold">
            Manage Agents
          </h2>
        </div>

        <div
          onClick={() => navigate("/upload")}
          className="
          cursor-pointer
          p-6
          border
          rounded-xl
          shadow
          hover:shadow-xl
          hover:-translate-y-1
          transition
          "
        >
          <h2 className="text-xl font-semibold">
            Upload CSV
          </h2>
        </div>

        <div
          onClick={() => navigate("/tasks")}
          className="
          cursor-pointer
          p-6
          border
          rounded-xl
          shadow
          hover:shadow-xl
          hover:-translate-y-1
          transition
          "
        >
          <h2 className="text-xl font-semibold">
            View Tasks
          </h2>
        </div>

      </div>
    </DashboardLayout>
  );
};

export default Dashboard;