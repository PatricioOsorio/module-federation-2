export const App = () => {
  const mode = import.meta.env.MODE;
  return (
    <div>
      <h1>Remote catalog</h1>

      <p>modo {mode}</p>
    </div>
  );
};
