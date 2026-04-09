import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../services/api";

function Detail() {
  const { code } = useParams();
  const [country, setCountry] = useState(null);

  useEffect(() => {
    api.get(`/alpha/${code}`)
      .then(res => setCountry(res.data[0]));
  }, [code]);

  if (!country) return <p>Carregando...</p>;

  return (
    <div>
      <img src={country.flags.png} width="200" />

      <h1>{country.name.common}</h1>
      <h2>{country.name.official}</h2>

      <p>Capital: {country.capital?.[0]}</p>
      <p>Região: {country.region}</p>
      <p>Sub-região: {country.subregion}</p>
      <p>População: {country.population.toLocaleString()}</p>
      <p>Área: {country.area} km²</p>

      <p>
        Idiomas: {Object.values(country.languages || {}).join(", ")}
      </p>

      <p>
        Moeda: {Object.values(country.currencies || {})
          .map(c => `${c.name} (${c.symbol})`)
          .join(", ")}
      </p>

      <button onClick={() => window.history.back()}>
        Voltar
      </button>
    </div>
  );
}

export default Detail;