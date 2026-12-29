import { useEffect } from "react";
import Home from "@/pages/Home";
import { goTo } from "@/lib/navigate";

function App() {
  useEffect(() => {
    const toHash = () => {
      const id = window.location.hash.slice(1);
      if (id && id !== "main") goTo(id === "education" ? "about" : id, { focus: false });
    };
    const timer = window.setTimeout(toHash, 60);
    window.addEventListener("hashchange", toHash);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("hashchange", toHash);
    };
  }, []);

  return <Home />;
}

export default App;
