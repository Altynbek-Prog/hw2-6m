import React from "react";
import ReactDOM from "react-dom/client";
import Main from "./main";

import {
  QueryClient,
  QueryClientProvider,
} from "@tanstack/react-query";

const queryClient = new QueryClient();

ReactDOM.createRoot(document.getElementById("root")).render(
  <QueryClientProvider client={queryClient}>
    <Main />
  </QueryClientProvider>
);