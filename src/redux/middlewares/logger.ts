import { Middleware } from '@reduxjs/toolkit';

const logger: Middleware = (store) => (next) => (action) => {
  const currentState = store.getState();
  // console.log('Current State =>', currentState);
  // console.log('Action Dispatched =>', action);

  const result = next(action); // Ensure the action continues through middleware

  // console.log('Updated State =>', store.getState());

  return result; // Return the result in case downstream middlewares rely on it
};

export default logger;
