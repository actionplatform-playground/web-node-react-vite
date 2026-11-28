import { Welcome } from "./components/Welcome";

export const PROJECT = {
  name: "web-node-react-vite",
  description: "",
  docsUrl: "https://github.com/actionplatform-playground/web-node-react-vite#readme",
};

export function App() {
  return (
    <main className="app">
      <Welcome
        name={PROJECT.name}
        description={PROJECT.description}
        docsUrl={PROJECT.docsUrl}
      />
    </main>
  );
}
