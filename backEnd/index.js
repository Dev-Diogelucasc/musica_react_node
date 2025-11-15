const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// Import do Bando de Dados
const bd_spotify = require("./bd_spotify.json");

// Rotas
// Rota Main
app.get("/", (req, res) => {
  return res.send("Rota Inicial");
});

// http://localhost:3000/cantores
app.get("/cantores", (req, res) => {
  const cantores = bd_spotify.map((cantor) => ({
    id: cantor.id,
    nome: cantor.nome,
    foto: cantor.foto
  }));
  return res.send(cantores);
});

// http://localhost:3000/cantor/:id
app.get("/cantor/:id", (req, res) => {
  let id = req.params.id;
  const cantor = bd_spotify.find((c) => c.id === id);

  if (!cantor) return res.status(404).json({ error: "Cantor não encontrado" });

  const result = {
    cantor: {
      nome: cantor.nome,
      foto: cantor.foto,
      seguidores: cantor.seguidores,
    },
    albums: cantor.albums.map((album) => ({
      id: album.id,
      nome: album.nome,
      foto: album.foto,
    })),
  };
  res.json(result);
});

// http://localhost:3000/album/:id
app.get("/album/:id", (req, res) => {
  const id = req.params.id;
  // Junta todos os álbuns de todos os cantores em um único array
  const todosAlbuns = bd_spotify.flatMap((cantor) => cantor.albums || []);

  const album = todosAlbuns.find((a) => a.id === id);

  if (!album) return res.status(404).json({ error: "Album não encontrado" });

  const result = {
    album: {
      nome: album.nome,
      lancamento: album.lancamento,
      foto: album.foto,
      qtFaixas: album.qt_faixas,
    },
    faixas:
      album.faixas.map((faixa) => ({
        numero: faixa.numero,
        nome: faixa.nome,
        duracao: faixa.duracao,
        preview: faixa.preview,
      })) || [],
  };
  return res.json(result);
});

app.listen(3000, () => console.log("Servidor Rodando na porta 3000 "));
