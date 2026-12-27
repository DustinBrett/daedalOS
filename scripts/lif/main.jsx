import "lif-kernel/node_env";

// Static imports can start while LIF is still loading the Node environment.
// Both React packages must see the same mode at module initialization.
process.env.NODE_ENV =
  new URLSearchParams(location.search).get("NODE_ENV") ||
  localStorage.getItem("NODE_ENV") ||
  "production";

const { default: React } = await import("react");
const { default: ReactDOM } = await import("react-dom/client");

// LIF compiles JSX in the desktop modules with the classic React runtime.
globalThis.React = React;

const { default: App } = await import("../../pages/_app.tsx");
const { default: Index } = await import("../../pages/index.tsx");
const root = document.createElement("div");

document.body.append(root);

ReactDOM.createRoot(root).render(<App Component={Index} pageProps={{}} />);
