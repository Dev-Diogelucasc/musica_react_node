import { Link } from "react-router-dom";
import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";

const Cantor = () => {
  const { id } = useParams();
  const [cantor, setCantor] = useState([]);
  const [albums, setalbums] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  async function loadCantor() {
    setLoading(true);
    setError(null);
    try {
      const url = `http://localhost:3000/cantor/${id}`;
      const response = await fetch(url);
      const data = await response.json();
      console.log(data);
      setCantor(data.cantor);
      setalbums(data.albums);
    } catch (error) {
      console.error(error);
      setError("Não foi possivel encontrar o cantor");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadCantor();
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
      <section className="max-w-5xl mx-auto space-y-10">
        <header className="rounded-2xl border border-white/10 bg-slate-900 p-6 shadow ">
          <div className="flex flex-col gap-6 md:flex-row md:items-center">
            <img
              src={cantor.foto}
              alt={cantor.nome}
              className="h-28 w-28 rounded-2xl object-cover border-4 border-white/30 shadow-lg"
            />
            <div className="space-y-2">
              <h2 className="text-3xl font-semibold">{cantor.nome}</h2>
              <p className="text-slate-400">{cantor.seguidores}</p>
            </div>
          </div>
        </header>

        <div className="rounded-3xl border border-white/5 bg-slate-900/40 p-6 shadow-inner">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-semibold">Álbuns deste artista</h3>
            <span className="text-xs uppercase tracking-[0.4em] text-slate-500">
              /album/:id
            </span>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {albums.map((album) => (
              <Link
                key={album.id}
                to={`/album/${album.id}`}
                className="flex items-center gap-4 rounded-2xl border border-white/10 bg-slate-900 p-4 transition hover:border-indigo-400"
              >
                <img
                  src={album.foto}
                  alt={album.nome}
                  className="h-16 w-16 rounded object-cover"
                />
                <div className="flex-1">
                  <p className="text-sm text-slate-400">{album.id}</p>
                  <p className="text-lg font-medium text-white">{album.nome}</p>
                </div>
                <span className="text-3xl text-indigo-400">↗</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default Cantor;
