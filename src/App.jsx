import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchQuote } from "./features/quoteSlice";

function App() {
  const dispatch = useDispatch();
  const { quote, loading, error } = useSelector((state) => state.quote);

  useEffect(() => {
    dispatch(fetchQuote());
  }, [dispatch]);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Random Quote Generator</h1>

      {loading && <p>Loading...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {quote && (
        <div style={{ margin: "20px auto", width: "60%" }}>
          <p style={{ fontSize: "1.2rem", fontStyle: "italic" }}>
            "{quote.content}"
          </p>
          <p>- {quote.author}</p>
        </div>
      )}

      <button
        onClick={() => dispatch(fetchQuote())}
        style={{
          padding: "10px 20px",
          borderRadius: "5px",
          cursor: "pointer",
          backgroundColor: "#007bff",
          color: "white",
          border: "none",
        }}
      >
        Get New Quote
      </button>
    </div>
  );
}

export default App;
