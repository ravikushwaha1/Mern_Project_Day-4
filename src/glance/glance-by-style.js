const styles = {
  container: {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "60px 20px",
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
  },
  header: {
    textAlign: "center",
    marginBottom: "60px"
  },
  title: {
    fontSize: "2.8rem",
    fontWeight: "600",
    color: "#333",
    margin: "0"
  },
  highlight: {
    color: "#4a6bff",
    fontWeight: "700"
  },
  gridContainer: {
    display: "flex",
    flexDirection: "column",
    gap: "30px",
    maxWidth: "800px",
    margin: "0 auto"
  },
  gridRow: {
    display: "flex",
    gap: "30px",
    justifyContent: "center"
  },
  gridItem: {
    borderRadius: "20px",
    padding: "30px",
    minHeight: "180px",
    width: "350px", // Fixed width for equal boxes
    display: "flex",
    alignItems: "center"
  },
  content: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    width: "100%"
  },
  icon: {
    color: "#333",
    opacity: "0.8"
  },
  number: {
    fontSize: "2.8rem",
    fontWeight: "bold",
    color: "#2c3e50",
    marginBottom: "10px"
  },
  label: {
    fontSize: "1.3rem",
    color: "#2c3e50",
    fontWeight: "500"
  },
  // Color styles
  pink: {
    backgroundColor: "#ffeef2",
    background: "linear-gradient(135deg, #fff5f7, #ffeef2)"
  },
  blue: {
    backgroundColor: "#e6f7ff",
    background: "linear-gradient(135deg, #e6f7ff, #d6f0ff)"
  },
  orange: {
    backgroundColor: "#fff4e6",
    background: "linear-gradient(135deg, #fff4e6, #ffeed9)"
  },
  green: {
    backgroundColor: "#e6fff2",
    background: "linear-gradient(135deg, #e6fff2, #d6ffe9)"
  }
};

export default styles;