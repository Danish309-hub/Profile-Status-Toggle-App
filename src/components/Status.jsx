import React from "react";

function Status({ status }) {
  return (
    <div>
      <h2>
  Current Status:
  <span className={status === "Online" ? "online" : "offline"}>
    {" "}
    {status}
  </span>
</h2>
    </div>
  );
}

export default React.memo(Status);