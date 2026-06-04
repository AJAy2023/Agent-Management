import { useState } from "react";
import DashboardLayout from "../Layouts/DashboardLayout";
import api from "../services/api";

const Upload = () => {
  const [file, setFile] = useState(null);
  const [error, setError] = useState("");

  const handleUpload = async () => {
    try {
      setError("");

      if (!file) {
        setError("Please select a file");
        return;
      }

      const formData = new FormData();
      formData.append("file", file);

      const response = await api.post(
        "/file",
        formData
      );

      alert(response.data.message);

      setFile(null);
    } catch (err) {
      setError(
        err?.response?.data?.message ||
          "Upload Failed"
      );
    }
  };

  return (
    <DashboardLayout>
      <h1 className="text-3xl font-bold mb-6">
        Upload CSV / XLSX
      </h1>

      {error && (
        <p className="text-red-500 mb-4">
          {error}
        </p>
      )}

      <div className="border p-6 rounded-xl shadow bg-white">
        <input
          type="file"
          accept=".csv,.xlsx,.xls"
          onChange={(e) =>
            setFile(e.target.files[0])
          }
          className="mb-4"
        />

        <button
          onClick={handleUpload}
          className="
          bg-sky-500
          hover:bg-sky-600
          text-white
          px-6
          py-3
          rounded-lg
          transition
          "
        >
          Upload
        </button>
      </div>
    </DashboardLayout>
  );
};

export default Upload;