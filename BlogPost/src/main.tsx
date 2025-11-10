import React from 'react';
import ReactDOM from 'react-dom/client';
import { Provider } from 'react-redux';
import { applyMiddleware, createStore, compose } from 'redux';
import { thunk } from '../node_modules/redux-thunk/dist/redux-thunk';
import App from './App.tsx';
import './index.css';
import reducers from './reducers';
import middleware from './middleware/index.ts'

const composeEnhancers = window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ || compose;


const store = createStore(reducers, composeEnhancers(applyMiddleware(thunk,middleware)))


ReactDOM.createRoot(document.getElementById('root')!).render(
  
    <Provider store={store}>
    <App />

    </Provider>,
)
