import Header from './components/Header';
import './App.css';
import HeroBanner from './components/HeroBanner';
import { Route, Routers, BrowserRoutes } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import ProductList from './components/ProductList';
import Footer from './components/Footer';
function App() {
  return (
    <div >
        <Header />
        <HeroBanner />
        <ProductList />
        <Footer />
    </div>
  );
}

export default App;
