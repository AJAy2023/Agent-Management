import { useEffect, useState } from "react";
import DashboardLayout from "../Layouts/DashboardLayout";
import api from "../services/api";

const Task = () => {
  const [tasks, setTasks] = useState([]);

  const getTasks = async () => {
    try {
      const response = await api.get("/tasks");

      setTasks(response.data.tasks);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    getTasks();
  }, []);

  return (
    <DashboardLayout>
      <h1 className="text-3xl font-bold mb-6">
        Tasks
      </h1>

      <table className="w-full border">
        <thead>
          <tr>
            <th className="border p-3">
              Customer
            </th>

            <th className="border p-3">
              Phone
            </th>

            <th className="border p-3">
              Notes
            </th>

            <th className="border p-3">
              Agent
            </th>
          </tr>
        </thead>

        <tbody>
          {tasks.map((task) => (
            <tr key={task._id}>
              <td className="border p-3">
                {task.firstName}
              </td>

              <td className="border p-3">
                {task.phone}
              </td>

              <td className="border p-3">
                {task.notes}
              </td>

              <td className="border p-3">
                {task.assignedAgent?.name}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </DashboardLayout>
  );
};

export default Task;