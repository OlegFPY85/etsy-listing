import React from 'react';
import './App.css';
import Listing from './components/listing'; // изменили на нижний регистр
import itemsData from './data/items.json';
import { ListingItem } from './types';

const App: React.FC = () => {
  const items: ListingItem[] = itemsData as ListingItem[];

  return (
    <div className="App">
      <header className="App-header">
        <h1>Etsy Listings</h1>
      </header>
      <main>
        <Listing items={items} />
      </main>
    </div>
  );
};

export default App;