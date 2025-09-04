import React, { Suspense } from "react";
import { RouterProvider } from "react-router-dom";
import Loader from "./Components/loader/Loader";
import router from "./routes/Routes";

function App() {
  return (
    <>
      {/* <Suspense fallback={<Loader />}> */}
      <RouterProvider router={router} />
      {/* </Suspense> */}
    </>
  );
}

export default App;
