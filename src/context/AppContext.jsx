//AppContent.jsx (setup the context)

//create context:  create context and provider component
import React, { createContext, useReducer } from 'react';   //import React and necessary hooks, createContext allows state/data to be shared across components, useReducer manage complex state logic mngs state transitions
import { appReducer, initialState } from './reducer';       //import reducer and initial state

export const AppContext = createContext();                  //create content obj, used to access/provide global state, returns obj w/provider & consumer

export const AppProvider = ({ children }) => {              //provider component, children are components wrapped inside <AppProvider>
  const [state, dispatch] = useReducer(appReducer, initialState);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
};