import Header from "./components/Header";

function App() {
  const dollarValue = 15;

  const convertToDong = (dollars) => dollars * 24560; 
  const convertToEuro = (dollars) => dollars * 0.92;   

  return (
    <main>
      <Header title="DEVICE CONVERSIONS" />
      
      <div className="converter-card">
        <label>CURRENT VALUE IN DOLLARS</label>
        <input type="number" value={dollarValue} disabled />

        <label>VALUE IN DONG</label>
        {/* Call the function here */}
        <input type="number" value={convertToDong(dollarValue)} disabled />

        <label>VALUE IN EURO</label>
        {/* Call the function here */}
        <input type="number" value={convertToEuro(dollarValue)} disabled />
      </div>
    </main>
  );
}

export default App;