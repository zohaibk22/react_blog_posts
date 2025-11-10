export const loggerMiddleware = (store) => (next) => (action) => {
  // console.log('testing - zohaib ---------------')
  // console.log(action)
  next(action)
};