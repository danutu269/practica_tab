import "./App.css";
import { useState } from "react";

function Tab({ value, onTabClick }) {
  return (
    <button className="butontab" onClick={onTabClick}>
      {value}
    </button>
  );
}

function Navigatie({ taburi }) {
  const [selectedTab, setSelectedTab] = useState(0);

  function handleClick(TabIndex) {
    setSelectedTab(TabIndex);
  }

  return (
    <main className="container">
      <nav>
        <div>
          <ul className="listaNav">
            <li>
              <Tab value={taburi[0]} onTabClick={() => handleClick(0)} />
            </li>
            <li>
              <Tab value={taburi[1]} onTabClick={() => handleClick(1)} />
            </li>
            <li>
              <Tab value={taburi[2]} onTabClick={() => handleClick(2)} />
            </li>
            <li>
              <Tab value={taburi[3]} onTabClick={() => handleClick(3)} />
            </li>
          </ul>
        </div>
      </nav>
      <div className="continut">
        {selectedTab === 0 && (
          <div className="continutTab1">
            <p>First Draw</p>
            <p>Newcastle - Barcelona</p>
          </div>
        )}
        {selectedTab === 1 && (
          <div className="continutTab2">
            <p>2nd Draw</p>
            <p>Real Madrid - Manchester City</p>
          </div>
        )}
        {selectedTab === 2 && (
          <div className="continutTab3">
            <p>3rd Draw</p>
            <p>PSG - Chelsea</p>
          </div>
        )}
        {selectedTab === 3 && (
          <div className="continutTab4">
            <p>4th Draw</p>
            <p>Atletico Madrid - Tottenham</p>
          </div>
        )}
      </div>
    </main>
  );
}

export default function App() {
  return <Navigatie taburi={[0, 1, 2, 3]} />;
}
