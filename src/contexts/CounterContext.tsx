import { createContext, useState, type Dispatch, type ReactNode, type SetStateAction } from "react";


type CounterContextType ={
    counter:number;
    setCounter: Dispatch<SetStateAction<number>>;
}

type CounterContextProviderProps = {
  children: ReactNode;
};





export const CounterContext = createContext<CounterContextType>
({
    counter: 0,
    setCounter: () => {},
});





export default function CounterContextProvider({ children }: CounterContextProviderProps) {
  const [counter, setCounter] = useState(0);

  return (
    <CounterContext.Provider value={{ counter, setCounter }}>
      {children}
    </CounterContext.Provider>
  );
}


