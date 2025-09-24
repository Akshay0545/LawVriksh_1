import React from 'react';
import { BibliographyProvider } from './contexts/BibliographyContext';
import Layout from './components/Layout/Layout';

function App() {
  return (
    <BibliographyProvider>
      <div className="App">
        <Layout />
      </div>
    </BibliographyProvider>
  );
}

export default App;
