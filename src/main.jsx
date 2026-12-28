import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from "react-router-dom";
import { CartProvider } from './components/cartcontext.jsx';
import './index.css'
import App from './App.jsx'
import { WishlistProvider } from './pages/wishlist.jsx';
import { Authprovider } from './components/authification.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
     
    <BrowserRouter>
    <CartProvider >
      <WishlistProvider>
        <Authprovider>
        <App />
        </Authprovider>
      </WishlistProvider>
    </CartProvider>
    </BrowserRouter>
  </StrictMode>,
)
