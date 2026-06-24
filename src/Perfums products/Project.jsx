import { useState , useEffect} from 'react'
import './Product.css' 

function Project() {
  const [Products , setProducts] = useState([])
  const [searchTerm , setSearchTerm] = useState('')

  useEffect(() => {
    fetch('https://dummyjson.com/products/category/fragrances')
      .then(res => res.json())
      .then(data => setProducts(data.products))
      .catch(err => console.log(err))
  } , [])

  const searchResult = Products.filter(product => 
    product.title.toLowerCase().includes(searchTerm.toLowerCase()) 
  );

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
  };

  const DeleteProduct = (id) => {
    const updatedProducts = Products.filter(product => product.id !== id);
    setProducts(updatedProducts);
  } 

  return (
    <div className='project-page'>
      
      <nav className='navbar' dir='ltr'>
        <div className='nav-logo'>AURA PERFUME ⚜️</div>
        <ul className='nav-links'>
          <li><a href="#home" className='active'>Home</a></li>
          <li><a href="#collection">Collections</a></li>
          <li><a href="#about">About Us</a></li>
        </ul>
        <div className='nav-search-box'>
          <input 
            type="text" 
            placeholder='Search for perfumes...' 
            value={searchTerm} 
            onChange={handleSearch} 
          />
        </div>
      </nav>

      <div className='main-content'>
        <header className='hero-section'>
          <h1>Our Luxury Perfume Collection</h1>
          <p>Discover your signature scent from top global brands</p>
        </header>

        <div className='projects'>
          {searchResult.length > 0 ? (
            searchResult.map(product => (
              <div className='project-card' key={product.id}>
                <div className='card-img-container'>
                  <img src={product.thumbnail} alt={product.title} />
                </div>
                <h2>{product.title}</h2>
                <p className='desc'>{product.description}</p>
                <div className='card-meta'>
                  <p className='price'>Price: ${product.price}</p>
                  <p className='rating'>⭐ {product.rating}</p>
                </div>
                <p className='brand'>Brand: {product.brand}</p>
                <button onClick={() => DeleteProduct(product.id)} className='btn-delete'>Delete</button>
              </div>
            ))
          ) : (
            <p className="no-results-msg">No perfumes match your search. Try another keyword! 🔍</p>
          )}
        </div>
      </div>

    </div>
  )
}

export default Project
