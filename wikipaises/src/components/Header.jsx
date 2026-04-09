function Header({ setRegion, region }) {
  const regions = ["europe", "americas", "asia", "africa", "oceania"];

  return (
    <header
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: "30px",
      }}
    >
      {/* LOGO */}
      <h1
        style={{
          fontSize: "28px",
          fontWeight: "bold",
          cursor: "pointer",
        }}
        onClick={() => setRegion("")}
      >
            WikiPaíses
      </h1>

      {/* MENU */}
      <nav style={{ display: "flex", gap: "20px" }}>
        {regions.map((r) => {
          const isActive = region === r;

          return (
            <span
              key={r}
              onClick={() => setRegion(r)}
              style={{
                position: "relative",
                cursor: "pointer",
                textTransform: "capitalize",
                color: isActive ? "#111" : "#777",
                fontWeight: isActive ? "bold" : "normal",
                paddingBottom: "5px",
                transition: "0.3s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = "#111";
              }}
              onMouseLeave={(e) => {
                if (!isActive) {
                  e.currentTarget.style.color = "#777";
                }
              }}
            >
              {r}

              {/* LINHA  */}
              <span
                style={{
                  position: "absolute",
                  left: 0,
                  bottom: 0,
                  width: isActive ? "100%" : "0%",
                  height: "2px",
                  backgroundColor: "#111",
                  transition: "0.3s",
                }}
              />
            </span>
          );
        })}

        {/* TODOS */}
        <span
          onClick={() => setRegion("")}
          style={{
            position: "relative",
            cursor: "pointer",
            color: region === "" ? "#111" : "#777",
            fontWeight: region === "" ? "bold" : "normal",
            paddingBottom: "5px",
          }}
        >
          Todos

          <span
            style={{
              position: "absolute",
              left: 0,
              bottom: 0,
              width: region === "" ? "100%" : "0%",
              height: "2px",
              backgroundColor: "#111",
              transition: "0.3s",
            }}
          />
        </span>
      </nav>
    </header>
  );
}

export default Header;