import NavBar from "@structure/NavBar";
import { structure } from "@styles/palette";

const PageStructure = ({ children }) => {
  return (
    <div className="h-screen overflow-hidden text-zinc-900 dark:text-zinc-100">
      <NavBar />
      <div
        style={{ width: `${structure.middleWidth}%` }}
        className="mx-auto mt-14 h-[calc(100vh-3.5rem)] overflow-y-auto"
      >
        {children}
      </div>
    </div>
  );
};

export default PageStructure;
