import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";

const Album = () => {
  const { id } = useParams();
  const [album, setAlbum] = useState([]);
  const [faixas, setFaixas] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  async function loadAlbum() {
    setLoading(true);
    setError(null);

    try {
      const url = `http://localhost:3000/album/${id}`;
      const response = await fetch(url);
      const data = await response.json();
      console.log(data);
      setAlbum(data.album);
      setFaixas(data.faixas);
    } catch (error) {
      console.error(error);
      setError("Erro ao Carregar as Faixas do album");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadAlbum();
  }, []);

  // Converte milissegundos -> minutos com 2 casas decimais (ex: "2.63 min")
  function msToMinutes(ms) {
    const n = Number(ms) || 0;
    const minutes = n / 60000;
    return minutes.toFixed(2) + " min";
  }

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
        <div className="rounded-3xl border border-white/10 bg-slate-900 p-6 shadow ">
          <div className="flex flex-col gap-6 md:flex-row md:items-center">
            <img
              src={album.foto}
              alt={album.nome}
              className="h-32 w-32 rounded-2xl object-cover border-4 border-white/30 shadow-lg"
            />
            <div className="space-y-2">
              <p className="text-xs uppercase tracking-[0.4em] text-fuchsia-300">
                Rota /album/:id
              </p>
              <h2 className="text-3xl font-semibold">{album.nome}</h2>
              <p className="text-sm text-slate-400">
                {album.lancamento} · {album.qtFaixas} Faixas
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-white/5 bg-slate-900/40 p-6 shadow-inner">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-semibold">Faixas</h3>
            <span className="text-xs uppercase tracking-[0.4em] text-slate-500">
              duração (min)
            </span>
          </div>
          <div className="space-y-3">
            {faixas.map((faixa) => (
              <div
                key={faixa.numero}
                className="flex items-center justify-between rounded-2xl bg-white/5 px-4 py-3 shadow-lg shadow-black/20 transition hover:bg-white/10"
              >
                <div>
                  <p className="text-sm text-slate-400">Faixa {faixa.numero}</p>
                  <p className="text-lg font-medium text-white">{faixa.nome}</p>
                </div>

                <div className="flex items-center gap-4">
                  <span className="text-sm font-semibold text-indigo-300">
                    {msToMinutes(faixa.duracao)}
                  </span>

                  {faixa.preview ? (
                    <a
                      href={faixa.preview}
                      target="_blank"
                      className="text-xs text-indigo-300 hover:underline"
                    >
                      Ouvir preview
                    </a>
                  ) : (
                    <span className="text-xs text-slate-500">Sem preview</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default Album;
