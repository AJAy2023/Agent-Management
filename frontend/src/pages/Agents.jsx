import { useEffect, useState } from "react";
import DashboardLayout from "../Layouts/DashboardLayout";
import api from "../services/api";

const Agents = () => {
  const [agents, setAgents] = useState([]);
const [error, setError] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    password: "",
  });

  const getAgents = async () => {
    try {
      const response = await api.get("/agents");
      setAgents(response.data.agents);
    }  catch (err) {
    setError(
      err?.response?.data?.message ||
      "Access Denied"
    );
  }
};

  useEffect(() => {
    getAgents();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
        setError("");
      await api.post("/agents", formData);

      alert("Agent Created");

      getAgents();

      setFormData({
        name: "",
        email: "",
        mobile: "",
        password: "",
      });
    }   catch (err) {
    setError(
      err?.response?.data?.message ||
      "Access Denied"
    );
  }
};

  return (
    <DashboardLayout>
      <h1 className="text-3xl font-bold mb-6">
        Agents
      </h1>
                {error && (
            <div className="
                bg-red-100
                border
                border-red-300
                text-red-700
                p-3
                rounded-lg
                mb-4
            ">
                {error}
            </div>
            )}
      <form
        onSubmit={handleSubmit}
        className="border p-6 rounded-xl mb-6"
      >
        <div className="grid grid-cols-2 gap-4">
          <input
            placeholder="Name"
            className="border p-3 rounded"
            value={formData.name}
            onChange={(e)=>
              setFormData({
                ...formData,
                name:e.target.value,
              })
            }
          />

          <input
            placeholder="Email"
            className="border p-3 rounded"
            value={formData.email}
            onChange={(e)=>
              setFormData({
                ...formData,
                email:e.target.value,
              })
            }
          />

          <input
            placeholder="Mobile"
            className="border p-3 rounded"
            value={formData.mobile}
            onChange={(e)=>
              setFormData({
                ...formData,
                mobile:e.target.value,
              })
            }
          />

          <input
            placeholder="Password"
            className="border p-3 rounded"
            value={formData.password}
            onChange={(e)=>
              setFormData({
                ...formData,
                password:e.target.value,
              })
            }
          />
        </div>

        <button className="mt-4 bg-sky-500 text-white px-6 py-3 rounded">
          Create Agent
        </button>
      </form>

      {agents.map((agent) => (
        <div
          key={agent._id}
          className="border p-4 rounded mb-2"
        >
          <h3>{agent.name}</h3>
          <p>{agent.email}</p>
          <p>{agent.mobile}</p>
        </div>
      ))}
    </DashboardLayout>
  );
};

export default Agents;