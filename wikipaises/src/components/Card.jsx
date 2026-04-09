import { useNavigate } from "react-router-dom";

function Card({ country }) {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/country/${country.cca3}`)}
      style={{
        borderRadius: "12px",
        overflow: "hidden",
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        cursor: "pointer",
        transition: "0.2s",
        backgroundColor: "#fff"
      }}
      onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.03)")}
      onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
    >
      <img
        src={country.flags.png}
        alt={country.name.common}
        style={{
          width: "100%",
          height: "140px",
          objectFit: "cover"
        }}
      />

      <div style={{ padding: "12px" }}>
        <h3 style={{ marginBottom: "8px" }}>
          {country.name.common}
        </h3>

        <p><strong>Capital:</strong> {country.capital?.[0] || "N/A"}</p>

        <p>
          <strong>Região:</strong>{" "}
          <span
            style={{
              backgroundColor: "#eee",
              padding: "2px 6px",
              borderRadius: "6px",
              fontSize: "12px"
            }}
          >
            {country.region}
          </span>
        </p>

        <p>
          <strong>População:</strong>{" "}
          {country.population.toLocaleString()}
        </p>
      </div>
    </div>
  );
}

export default Card;