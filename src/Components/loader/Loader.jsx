import React from "react";
import { ClipLoader } from "react-spinners";

function Loader() {
  return (
    <div
      style={{
        position: "absolute",
        top: "45%",
        left: "44%",
        zIndex: 100,
      }}
    >
      <ClipLoader color="gold" />
    </div>
  );
}

export default Loader;
