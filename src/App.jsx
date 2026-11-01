import React, { Component } from "react";
import "./App.css";
import Navbar from "./Components/Navbar/Navbar.jsx";
import {BrowserRouter,Routes,Route} from 'react-router-dom';
import Shop from "./Pages/Shop.jsx";
import ShopCategory from "./Pages/ShopCategory.jsx";
import Product from "./Pages/Product.jsx";
import LoginSignup from "./Pages/LoginSignup.jsx";
import Cart from "./Pages/Cart.jsx";
import Footer from "./Components/Footer/Footer.jsx";
import men_banner from './Components/Assets/banner_mens.png'
import women_banner from './Components/Assets/banner_women.png'
import kid_banner from './Components/Assets/banner_kids.png'

// import User from "./components/User";

// import Errorboundary from "./components/Errorboundary";
// import ErrorBoundary from './components/Errorboundary';

class App extends Component {
  render() {
    return (
      <div>
        <BrowserRouter>
        <Navbar/>
        <Routes>
          <Route path='/' element={<Shop/>}/>
          <Route path='/mens' element={<ShopCategory banner={men_banner} category="men"/>}/>
          <Route path='/womens' element={<ShopCategory banner={women_banner} category="women"/>}/>
          <Route path='/kids' element={<ShopCategory banner={kid_banner} category="kid"/>}/>
          <Route path='/product' element={<Product/>}>
           <Route path=':productId' element={<Product/>}/>
          </Route>
          <Route path='/cart' element={<Cart/>}/>
          <Route path='/login' element={<LoginSignup/>}/>
        </Routes>
        <Footer/>
        </BrowserRouter>
        {/* <ErrorBoundary>
        <Hero heroName= "Batman" />
        </ErrorBoundary>
        <ErrorBoundary>
        <Hero heroName= "Joker" />
        </ErrorBoundary> */}
        {/* <Clickcounter/>
        <Hovercounter/>
          <User render={(isLoggedin)=>isLoggedin?'manasa':'guest'}/> */}
        
      </div>
    )
  
  }
}
export default App


//use imperative handle hook,use layout effect hook,use debug value