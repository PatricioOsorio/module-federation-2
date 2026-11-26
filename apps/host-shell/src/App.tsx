export const App = () => {
  const mode = import.meta.env.MODE;
  return (
    <div>
      <h1>Catalog Shell (Host)</h1>

      <p>modo {mode}</p>
    </div>
  );
};
