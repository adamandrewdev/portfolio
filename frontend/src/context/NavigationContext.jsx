import { createContext, useContext } from "react";

const NavigationContext = createContext([]);

export const NavigationProvider = ({ pages, children }) => (
  <NavigationContext.Provider value={pages}>
    {children}
  </NavigationContext.Provider>
);

export const useNavigation = () => useContext(NavigationContext);
