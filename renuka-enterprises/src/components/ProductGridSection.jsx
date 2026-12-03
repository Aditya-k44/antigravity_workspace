import { useState } from 'react';
import { ArrowUpRight, Layers, Image as ImageIcon } from 'lucide-react';
import { PRODUCTS } from '../data/productsData';

export default function ProductGridSection({ onEnquireProduct }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [failedImages, setFailedImages] = useState({});

  const categories = ['All', ...new Set(PRODUCTS.map(p => p.category))];

  const filteredProducts = selectedCategory === 'All'
    ? PRODUCTS
    : PRODUCTS.filter(p => p.category === selectedCategory);

  const handleImageError = (id) => {
    setFailedImages(prev => ({ ...prev, [id]: true }));
  };

  return (
    <section className="section" id="products">
      <div className="container">
        {/* Section Intro */}
        <div className="section-intro">
          <div className="badge-tag">
            <Layers size={13} />
            <span>Product Portfolio</span>
          </div>
          <h2 className="section-h2">Engineered Industrial Products & Services</h2>
          <p>
            Explore our precision machine spares, hydraulic power units, process vessels, and automation equipment manufactured at MIDC Waluj.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="category-tabs">
          {categories.map((cat, idx) => (
            <button
              key={idx}
              className={`cat-tab ${selectedCategory === cat ? 'active' : ''}`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="product-grid">
          {filteredProducts.map(product => {
            const hasImage = product.image && !failedImages[product.id];

            return (
              <div key={product.id} className="product-card">
                <div className="product-media">
                  {hasImage ? (
                    <>
                      <img
                        src={product.image}
                        alt=""
                        aria-hidden="true"
                        className="product-media-bg"
                        loading="lazy"
                        decoding="async"
                      />
                      <img
                        src={product.image}
                        alt={product.title}
                        className="product-media-img"
                        loading="lazy"
                        decoding="async"
                        onError={() => handleImageError(product.id)}
                      />
                    </>
                  ) : (
                    <div className="product-media-placeholder">
                      <ImageIcon size={28} strokeWidth={1.6} />
                      <span>{product.id}.jpeg</span>
                    </div>
                  )}
                </div>

                <div className="product-card-body">
                  <div className="product-top">
                    <span className="product-tag">{product.tag}</span>
                    <h3 className="product-title">{product.title}</h3>
                    <p className="product-desc">{product.description}</p>
                    <div className="product-specs">{product.specs}</div>
                  </div>

                  <div className="product-card-footer">
                    <span style={{ fontSize: '0.78rem', color: 'var(--text-faint)' }}>
                      {product.category}
                    </span>

                    <button
                      onClick={() => onEnquireProduct(product)}
                      className="btn btn-sm btn-primary"
                      style={{ borderRadius: 'var(--radius-pill)', gap: '0.35rem' }}
                      title={`Enquire about ${product.title}`}
                    >
                      <span>Enquire</span>
                      <ArrowUpRight size={14} />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
