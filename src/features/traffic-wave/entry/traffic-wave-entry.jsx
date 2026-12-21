import React from 'react';
import { createRoot } from 'react-dom/client';
import WireTerrain from '../components/WireTerrain';

const mount = document.getElementById('wireTerrainMount');
if (mount) {
  createRoot(mount).render(
    <WireTerrain background="#080a10" lineColor="#cf862f" accent="#ffac35"
      density={52} speed={16} relief={82} sunSize={55} hover={42} />
  );
}
