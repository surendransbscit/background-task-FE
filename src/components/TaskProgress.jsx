import React from "react";

const TaskProgress = ({ status, progress, result }) => {
  return (
    <div className="mt-4">
      {status === "PROGRESS" && (
        <div className="progress">
          <div
            className="progress-bar progress-bar-striped progress-bar-animated bg-info"
            style={{
              width: `${
                result?.total
                  ? (progress / result.total) * 100
                  : 0
              }%`,
            }}
          >
            {progress}/{result?.total}
          </div>
        </div>
      )}

      {status === "SUCCESS" && result?.status === "SUCCESS" && (
        <p className="text-success mt-2">
           PDF Path: http://127.0.0.1:8000/{result.file_path}
        </p>
      )}

      {status === "SUCCESS" && result?.status === "FAILED" && (
        <p className="text-danger mt-2">
          {/*  Task failed: {result.error} */}
        </p>
      )}

      {status === "FAILURE" && (
        <p className="text-danger mt-2"> Celery task failed completely</p>
      )}
    </div>
  );
};

export default TaskProgress;
