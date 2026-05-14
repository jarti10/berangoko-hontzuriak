/* ---------- APP ---------- */

function App() {
  window.useReveal();
  return (
    <div className="relative bg-ink">
      <window.TopNav />
      <window.Hero />
      <window.Scoreboards />
      <window.Cronica />
      <window.ChampionsGrid />
      <window.ElCamino />
      <window.PartidoAPartido />
      <window.Gallery />
      <window.Cierre />
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
