import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./styles/main.css";
import { Provider } from "react-redux";
import { Store } from "./Reducers/Store";

const rootElement = document.getElementById("root");
const Engine = createRoot(rootElement);

Engine.render(
    <React.StrictMode>
        <Provider store={Store}>
            <App />
        </Provider>
    </React.StrictMode>
);

