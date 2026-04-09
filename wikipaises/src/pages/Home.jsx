import { useEffect, useState } from "react";
import api from "../services/api";
import Card from "../components/Card";
import Header from "../components/Header";

function Home() {
  const [countries, setCountries] = useState([]);
  const [search, setSearch] = useState("");
  const [region, setRegion] = useState("");
  const [page, setPage] = useState(1);

  const countriesPerPage = 12;

  // Carrega países ao iniciar
  useEffect(() => {
    fetchCountries();
  }, []);

  // Resetar página quando busca ou filtro mudar
  useEffect(() => {
    setPage(1);
  }, [search, region]);

const fetchCountries = async () => {
  try {
    const response = await api.get(
      "/all?fields=name,flags,capital,region,population,cca3"
    );
    setCountries(response.data);
  } catch (error) {
    console.error("Erro ao buscar países:", error);
  }
};

  // Filtro por região
  const filteredByRegion = region
    ? countries.filter(
        (c) => c.region.toLowerCase() === region.toLowerCase()
      )
    : countries;

  // Filtro por busca
  const filtered = filteredByRegion.filter((c) =>
    c.name.common.toLowerCase().includes(search.toLowerCase())
  );

  // Paginação
  const start = (page - 1) * countriesPerPage;
  const currentCountries = filtered.slice(
    start,
    start + countriesPerPage
  );

  const totalPages = Math.ceil(filtered.length / countriesPerPage);

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      
      {/* HEADER */}
<Header setRegion={setRegion} region={region} />

      {/* HERO */}
      <section style={{ marginBottom: "30px" }}>
        <h1 style={{ fontSize: "40px", marginBottom: "10px" }}>
          Explore the Atlas
        </h1>
        <p style={{ color: "#666" }}>
          A curated digital archive of sovereign nations and cultures.
        </p>
      </section>

      {/* BUSCA + FILTRO */}
      <div
        style={{
          display: "flex",
          gap: "10px",
          marginBottom: "20px",
        }}
      >
        <input
          style={{ padding: "10px", flex: 1 }}
          placeholder="Buscar país..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          style={{ padding: "10px" }}
          value={region}
          onChange={(e) => setRegion(e.target.value)}
        >
          <option value="">Todos</option>
          <option value="americas">Américas</option>
          <option value="europe">Europa</option>
          <option value="asia">Ásia</option>
          <option value="africa">África</option>
          <option value="oceania">Oceania</option>
        </select>
      </div>

      {/* INFO */}
      <p style={{ marginBottom: "10px" }}>
        Total de países: {filtered.length}
      </p>

      {/* GRID */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "20px",
        }}
      >
        {currentCountries.length > 0 ? (
          currentCountries.map((country) => (
            <Card key={country.cca3} country={country} />
          ))
        ) : (
          <p>Nenhum país encontrado.</p>
        )}
      </div>

      {/* PAGINAÇÃO */}
      <div
        style={{
          marginTop: "30px",
          display: "flex",
          justifyContent: "center",
          gap: "20px",
          alignItems: "center",
        }}
      >
        <button
          onClick={() => setPage(page - 1)}
          disabled={page === 1}
        >
          ← Anterior
        </button>

        <span>
          Página {page} de {totalPages || 1}
        </span>

        <button
          onClick={() => setPage(page + 1)}
          disabled={page === totalPages || totalPages === 0}
        >
          Próxima →
        </button>
      </div>
    </div>
  );
}

export default Home;