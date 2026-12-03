import { BrowserRouter } from "react-router-dom";
import Approutes from "./routes/Approutes";
import { ToastContainer } from "react-toastify";

function App() {
  return (
    <>
      <BrowserRouter>
        <ToastContainer position="top-right" autoClose={2500} />
        <Approutes />
      </BrowserRouter>
    </>
  );
}

export default App;
