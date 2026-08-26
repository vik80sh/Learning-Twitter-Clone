import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "./store";
import { restoreSession } from "./store/slices/authSlice";
import RouterComponent from "./routers/router";

function App() {
  const dispatch = useAppDispatch();
  const isInitialized = useAppSelector((state) => state.auth.isInitialized);

  useEffect(() => {
    dispatch(restoreSession());
  }, [dispatch]);

  if (!isInitialized) {
    return <div>Checking session...</div>;
  }

  return <RouterComponent />;
}

export default App
