import { Link } from "react-router-dom";
import { useState, useEffect } from "react";

function App() {
  const [cantores, setCantores] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  async function loadCantores() {
    setLoading(true);
    setError(null);
    try {
      const url = `http://localhost:3000/cantores`;
      const response = await fetch(url);
      const data = await response.json();
      console.log(data);
      setCantores(data);
    } catch (error) {
      console.error(error);
      setError("Não foi possivel Carregar os cantores");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadCantores();
  }, []);

  if (loading)
    return (
      <div className="flex justify-center py-20 text-slate-300">
        Carregando...
      </div>
    );

  if (error)
    return (
      <div className="bg-red-900 text-red-200 rounded-xl p-6 text-center">
        {error}
      </div>
    );

  return (
    <main className="min-h-[calc(100vh-16rem)] bg-slate-950 text-slate-100 px-4 py-10">
      <section className="max-w-6xl mx-auto space-y-10">
        <div className="space-y-3 text-center">
          <h2 className="text-4xl font-bold">Explore os cantores da API</h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {cantores.map((cantor) => (
            <Link
              key={cantor.id}
              to={`/cantor/${cantor.id}`}
              className=" block rounded-2xl border border-white/10 bg-slate-900 p-5 shadow-2xl  transition hover:-translate-y-1 hover:border-indigo-400"
            >
              <div className="flex items-center gap-4">
                <img
                  src={cantor.foto}
                  alt={cantor.nome}
                  className="h-16 w-16 rounded-full object-cover border-2 border-white/30"
                />
                <div>
                  <h3 className="text-xl font-semibold">{cantor.nome}</h3>
                </div>
              </div>
              <div className="mt-4 flex items-center text-sm">
                <span className="text-slate-400">ID: {cantor.id}</span>
              </div>
              <p className="mt-4 text-xs uppercase tracking-[0.3em] text-slate-500">
                Ver rota /cantor/:id
              </p>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}

export default App;
