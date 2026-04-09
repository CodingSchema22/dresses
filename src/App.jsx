import Navbar from './Components/Navbar/Navbar';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css';
import Footer from './Components/Footer/Footer';

import LoginSignup from './pages/LoginSignup'; 
import Shop from './pages/Shop';
import Product from './pages/Product';
import Cart from './pages/Cart';
import ShopCategory from './pages/ShopCategory';

import men_banner from './Components/Assets/banner_mens.png';
import women_banner from './Components/Assets/banner_women.png';
import kid_banner from './Components/Assets/banner_kids.png';

const App = () => {
  return (
    <BrowserRouter>

      <Navbar />

      <Routes>
        <Route path='/' element={<Shop />} />

        {/* ✅ FIXED CATEGORY NAMES */}
     <Route path='/men' element={<ShopCategory banner={men_banner} category="men" />} />
<Route path='/women' element={<ShopCategory banner={women_banner} category="women" />} />
<Route path='/kids' element={<ShopCategory banner={kid_banner} category="kid" />} />

        <Route path='/product/:productId' element={<Product />} />
        <Route path='/cart' element={<Cart />} />
        <Route path='/login' element={<LoginSignup />} />
      </Routes>

      <Footer />

    </BrowserRouter>
  );
};

export default App;