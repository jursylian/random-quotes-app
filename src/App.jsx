import React from "react";
import Quote from "./components/Quote/Quote.jsx";
import styles from "./App.module.css";

const App = () => {
  return (
    <div className={styles.app}>
      <Quote />
    </div>
  );
};

export default App;
