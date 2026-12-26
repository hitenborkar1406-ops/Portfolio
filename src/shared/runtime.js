// All interactive sections on index.html share this single React runtime.
import React from 'react';
import * as dom from 'react-dom';
import * as client from 'react-dom/client';

window.portfolioRuntime = { react: React, 'react-dom': dom, 'react-dom/client': client };
