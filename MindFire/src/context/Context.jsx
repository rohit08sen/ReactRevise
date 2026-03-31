/* eslint-disable react-refresh/only-export-components */
import { createContext } from "react";
export const AppContext = createContext();

const ContextProvider = (props) => {
    const phone = "+91 1234567891";
  const name = "Rohit"; 
  return <AppContext.Provider value={{ phone, name }}>
    {props.children}
  </AppContext.Provider>;
}

export default ContextProvider;