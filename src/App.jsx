import CartContextProvider from './store/shoppingCartContext.jsx'
import Product from './components/Product.jsx'
import Header from './components/Header.jsx'
import Shop from './components/Shop.jsx'
import { DATA } from './data.js'


function App() {


  return (
    <CartContextProvider>
      <Header />
      <Shop>
        {DATA.map((product) => (
          <li key={product.id}>
              <Product {...product}/>
          </li>
        ))}
      </Shop>
    </CartContextProvider>
  )
}

export default App
