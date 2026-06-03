import { createContext } from "react";

export const AppContext = createContext({
  theme: "light",
  user: "Guest",
});

export function AppProvider({ children }) {
  const data = {
    theme: "green",
    user: "Mukola",
  };

  return (
    <AppContext.Provider value={data}>
      {children}
    </AppContext.Provider>
  );
}