export const actionLogger = (store) => (next) => (action) => {

  console.log("Previous State:", store.getState());

  console.log("Action Dispatched:", action);

  const result = next(action);

  console.log("Updated State:", store.getState());

  return result;
};