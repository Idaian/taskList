import { memo, useEffect, useState } from "react";

export default memo(function Button({ cl, children }) {
  const [dark, setDark] = useState(() => {
    if (localStorage.theme === "dark") return true;
    if (localStorage.theme === "light") return false;
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add("dark");
      localStorage.theme = "dark"; 
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.theme = "light";}
     
  }, [dark]);
  

  return (
    <>
      <div   onClick={() => setDark(!dark)} className={`w-[50px] h-[35px] rounded-[10px] bg-black  cursor-pointer   ${cl}`}>
        {children}
      </div>
    </>
  );
})
