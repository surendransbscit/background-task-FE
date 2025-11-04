import React, { useState } from "react";
import { startSalaryTask, getTaskStatus } from "../api/salaryApi";
import TaskProgress from "../components/TaskProgress";
import { ToastContainer, toast } from "react-toastify";
import "bootstrap/dist/css/bootstrap.min.css";
import "react-toastify/dist/ReactToastify.css";

const SalarySlipPage = () => {
  const [taskId, setTaskId] = useState(null);
  const [status, setStatus] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  // 🔹 Start Celery Task
  const handleStartTask = async () => {
    try {
      setLoading(true);
      const res = await startSalaryTask();

      setTaskId(res.task_id);
      setStatus(null);
      setResult(null);

      toast.success(" PDF generation started");
    } catch (err) {
      toast.error("Failed to start task. Please try again!");
      console.error("Start task error:", err);
    } finally {
      setLoading(false);
    }
  };

  // 🔹 Check Task Status
  const handleCheckStatus = async () => {
    if (!taskId) {
      toast.warning("Please start a task first!");
      return;
    }

    try {
      const res = await getTaskStatus(taskId);
      console.log("Task status:", res);

      setStatus(res.status);
      setResult(res.result);

      // ✅ Proper result-based handling
      if (res.status === "PROGRESS") {
        toast.info(
          ` Progress: ${res.result?.current || 0} / ${res.result?.total || "?"}`
        );
      }
      else if (res.status === "SUCCESS" && res.result?.status === "SUCCESS") {
        toast.success(" PDF generation completed successfully!");
      }
      else if (res.status === "SUCCESS" && res.result?.status === "FAILED") {
        toast.error(` ${res.result?.error || "Unknown error"}`);
      }
      else if (res.status === "FAILURE") {
        toast.error(" Celery task crashed or failed!");
      }
      else {
        toast.info(` Status: ${res.status}`);
      }
    } catch (err) {
      toast.error(" Error checking task status!");
      console.error("Check status error:", err);
    }
  };

  return (
    <div className="container py-4" style={{ marginLeft: "350px" }}>
      <ToastContainer position="top-right" />

      <div className="card shadow-lg p-4">
        <h3 className="mb-4 text-center text-primary">
          Salary Slip PDF Generator
        </h3>

        {taskId && (
          <div className="mt-3">
            <p>
              <strong> Task ID:</strong> {taskId}
            </p>
            <p>
              <strong>Status:</strong> {status || "Not checked yet"}
            </p>
            {result?.status && (
              <p>
                <strong>Result Status:</strong>{" "}
                <span
                  className={
                    result.status === "FAILED"
                      ? "text-danger"
                      : "text-success"
                  }
                >
                  {result.status}
                </span>
              </p>
            )}
            {/* {result?.error && (
              <p className="text-danger">
                <strong>Error:</strong> {result.error}
              </p>
            )} */}
          </div>
        )}

        {/* Progress Component */}
        <TaskProgress
          status={status}
          progress={result?.current}
          result={result}
        />
        <div className="d-flex justify-content-end gap-3 mb-3 mt-5" >
          <button
            className="btn btn-primary"
            onClick={handleStartTask}
            disabled={loading}
          >
            {loading ? " Starting..." : "Start PDF Generation"}
          </button>

          <button
            className="btn btn-success"
            onClick={handleCheckStatus}
            disabled={!taskId}
          >
            Check Task Status
          </button>
        </div>
      </div>

    </div>
  );
};

export default SalarySlipPage;
