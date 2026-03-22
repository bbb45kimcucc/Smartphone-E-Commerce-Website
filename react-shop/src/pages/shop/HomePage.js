import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import categoryService from '../../services/categoryService';

// NỘI DUNG CSS TỪ HomePage.css ĐÃ ĐƯỢC GỘP VÀO ĐÂY
const HomePageStyles = `
.homepage-container {
    padding: 0 20px;
    max-width: 1300px; /* Tăng độ rộng tối đa */
    margin: 0 auto;
    font-family: 'Inter', sans-serif; /* Đã chuyển sang Inter font */
}

/* --- Hero Banner --- */
.hero-banner {
    background: linear-gradient(135deg, #007bff, #00c6ff); /* Gradient xanh dương hiện đại */
    color: white;
    text-align: center;
    padding: 100px 30px; /* Tăng padding */
    border-radius: 15px; /* Bo tròn nhiều hơn */
    margin: 30px 0;
    box-shadow: 0 12px 25px rgba(0, 123, 255, 0.3); /* Đổ bóng nổi bật */
    position: relative;
    overflow: hidden; /* Ẩn các phần tử giả tràn ra */
}

.hero-banner::before, .hero-banner::after {
    content: '';
    position: absolute;
    background: rgba(255, 255, 255, 0.1);
    border-radius: 50%;
    opacity: 0.7;
}

.hero-banner::before {
    width: 150px;
    height: 150px;
    top: -50px;
    left: -50px;
}

.hero-banner::after {
    width: 200px;
    height: 200px;
    bottom: -80px;
    right: -80px;
}

.hero-title {
    font-size: 4em; /* Tiêu đề lớn và ấn tượng */
    margin: 0 0 15px 0;
    font-weight: 800; /* Rất đậm */
    text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.2);
}

.hero-subtitle {
    font-size: 1.8em; /* Phụ đề lớn */
    margin-top: 10px;
    font-weight: 300;
    max-width: 800px;
    margin-left: auto;
    margin-right: auto;
}

.hero-button {
    display: inline-block;
    margin-top: 35px;
    padding: 15px 45px; /* Nút lớn hơn */
    background-color: white;
    color: #007bff; /* Màu chữ xanh */
    text-decoration: none;
    border-radius: 50px;
    font-weight: bold;
    font-size: 1.25em; /* Font size lớn hơn */
    transition: all 0.3s ease;
    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.2);
}

.hero-button:hover {
    background-color: #e0e0e0;
    color: #0056b3;
    transform: translateY(-3px); /* Hiệu ứng nổi */
    box-shadow: 0 6px 15px rgba(0, 0, 0, 0.3);
}

/* --- Section Titles --- */
.section-title {
    font-size: 2.5em;
    color: #333;
    text-align: center;
    margin: 60px 0 40px 0;
    font-weight: 700;
    position: relative;
}

.section-title::after {
    content: '';
    display: block;
    width: 80px;
    height: 4px;
    background-color: #007bff;
    margin: 15px auto 0 auto;
    border-radius: 2px;
}

/* --- Category Section --- */
.category-section {
    padding: 50px 0;
}

.category-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); /* 5 cột trên desktop, tự co giãn */
    gap: 25px;
    justify-content: center;
}

.category-card {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    text-decoration: none;
    color: #333;
    background-color: #f8f9fa;
    padding: 25px 15px;
    border-radius: 12px;
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.08);
    transition: transform 0.3s ease, box-shadow 0.3s ease, background-color 0.3s ease;
}

.category-card:hover {
    transform: translateY(-8px);
    box-shadow: 0 10px 25px rgba(0, 123, 255, 0.2);
    background-color: #e6f2ff; /* Màu nền nhẹ khi hover */
}

.category-icon {
    font-size: 3.5em; /* Icon lớn hơn */
    margin-bottom: 15px;
    color: #007bff; /* Màu icon xanh */
}

.category-name {
    font-size: 1.3em;
    font-weight: 600;
    margin: 0;
    color: #333;
}

/* --- Featured Products Section --- */
.featured-products-section {
    padding: 50px 0;
}

.featured-products-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); /* 4 cột */
    gap: 30px;
    justify-content: center;
}

.product-card-homepage {
    display: flex;
    flex-direction: column;
    text-decoration: none;
    color: #333;
    border: 1px solid #e0e0e0;
    border-radius: 12px;
    overflow: hidden;
    text-align: center;
    transition: transform 0.3s ease, box-shadow 0.3s ease;
    background-color: #ffffff;
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);
}

.product-card-homepage:hover {
    transform: translateY(-8px);
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
}

.product-card-image-wrapper {
    background-color: #f8f9fa; /* Nền nhẹ cho ảnh */
    padding: 20px;
    height: 250px; /* Chiều cao cố định cho wrapper ảnh */
    display: flex;
    align-items: center;
    justify-content: center;
    border-bottom: 1px solid #eee;
}

.product-card-image {
    max-width: 100%;
    max-height: 100%;
    object-fit: contain; /* Đảm bảo ảnh vừa khung mà không bị cắt */
    border-radius: 8px;
}

.product-card-title {
    font-size: 1.4em;
    margin: 15px 15px 5px 15px;
    font-weight: 600;
    height: 60px; /* Chiều cao cố định cho tiêu đề */
    overflow: hidden;
    text-overflow: ellipsis;
    display: -webkit-box;
    -webkit-line-clamp: 2; /* Giới hạn 2 dòng */
    -webkit-box-orient: vertical;
}

.product-card-price {
    color: #dc3545; /* Màu đỏ nổi bật cho giá */
    font-weight: bold;
    font-size: 1.5em;
    margin: 0 15px 5px 15px;
}

.product-card-original-price {
    color: #6c757d;
    font-size: 0.9em;
    margin-bottom: 15px;
}

.loading-text {
    text-align: center;
    font-size: 1.2em;
    color: #666;
    margin-top: 30px;
}

/* --- About Us / CTA Section --- */
.about-us-cta-section {
    text-align: center;
    padding: 80px 0;
    border-top: 1px solid #e0e0e0;
    margin-top: 60px;
    background-color: #f8f9fa;
    border-radius: 15px;
    box-shadow: 0 -4px 10px rgba(0,0,0,0.05);
    margin-bottom: 30px;
}

.cta-title {
    font-size: 2.8em;
    color: #333;
    margin-bottom: 20px;
    font-weight: 700;
}

.cta-description {
    max-width: 700px;
    margin: 15px auto 30px auto;
    color: #666;
    font-size: 1.15em;
    line-height: 1.6;
}

.cta-link {
    color: #007bff;
    text-decoration: none;
    font-weight: bold;
    font-size: 1.2em;
    transition: color 0.2s ease;
}

.cta-link:hover {
    color: #0056b3;
    text-decoration: underline;
}

/* Responsive adjustments */
@media (max-width: 1200px) {
    .homepage-container {
        padding: 0 15px;
    }
}

@media (max-width: 992px) {
    .hero-title {
        font-size: 3.2em;
    }
    .hero-subtitle {
        font-size: 1.4em;
    }
    .hero-banner {
        padding: 80px 20px;
    }
    .category-grid {
        grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
    }
    .featured-products-grid {
        grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    }
    .section-title {
        font-size: 2em;
    }
    .cta-title {
        font-size: 2.2em;
    }
    .cta-description {
        font-size: 1em;
    }
}

@media (max-width: 768px) {
    .hero-title {
        font-size: 2.5em;
    }
    .hero-subtitle {
        font-size: 1.2em;
    }
    .hero-banner {
        padding: 60px 15px;
    }
    .hero-button {
        padding: 12px 35px;
        font-size: 1.1em;
    }
    .category-grid {
        grid-template-columns: repeat(2, 1fr); /* 2 cột trên mobile */
    }
    .featured-products-grid {
        grid-template-columns: repeat(1, 1fr); /* 1 cột trên mobile */
    }
    .product-card-image-wrapper {
        height: 200px;
    }
    .product-card-title {
        font-size: 1.2em;
    }
    .product-card-price {
        font-size: 1.3em;
    }
    .section-title {
        font-size: 1.8em;
        margin: 40px 0 30px 0;
    }
    .about-us-cta-section {
        padding: 50px 15px;
    }
    .cta-title {
        font-size: 1.8em;
    }
}

@media (max-width: 576px) {
    .category-grid {
        grid-template-columns: 1fr; /* 1 cột trên điện thoại nhỏ */
    }
    .category-icon {
        font-size: 3em;
    }
    .category-name {
        font-size: 1.1em;
    }
}
    .category-card {
    position: relative; /* quan trọng để submenu nằm đúng */
}

.category-submenu {
    display: none; /* ẩn mặc định */
    position: absolute; /* hiện ra trên */
    top: 100%; /* ngay dưới category cha */
    left: 0;
    background-color: #f8f9fa;
    border-radius: 8px;
    padding: 10px 0;
    min-width: 180px;
    box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    z-index: 10;
}

.category-submenu-item {
    padding: 8px 15px;
    color: #333;
    font-size: 0.95em;
}

.category-submenu-item:hover {
    background-color: #e6f2ff;
    color: #007bff;
}

.category-card:hover .category-submenu {
    display: block; /* hiện submenu khi hover vào category cha */
}

`

;

const ProductCard = ({ product }) => (
    <Link to={`/product/${product.slug}`} className="product-card-homepage">
      <div className="product-card-image-wrapper">
        <img src={product.imageUrl} alt={product.name} className="product-card-image" />
      </div>
      <h4 className="product-card-title">{product.name}</h4>
      <p className="product-card-price">{product.price.toLocaleString('vi-VN')} VNĐ</p>
      {product.originalPrice && product.originalPrice > product.price && (
        <p className="product-card-original-price">
          <del>{product.originalPrice.toLocaleString('vi-VN')} VNĐ</del>
        </p>
      )}
    </Link>
);

function HomePage() {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingCategories, setLoadingCategories] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setLoadingCategories(true);
      try {
        // Fetch categories (sử dụng service của bạn)
        const categoriesData = await categoryService.getAll();
        setCategories(categoriesData);
        setLoadingCategories(false);

        // Giả lập dữ liệu sản phẩm nổi bật
        const dummyFeaturedProducts = [
            { id: 1, name: 'Điện thoại Samsung Galaxy S24 Ultra', slug: 'samsung-galaxy-s24-ultra', imageUrl: 'https://via.placeholder.com/200x200?text=S24+Ultra', price: 25990000, originalPrice: 28990000 },
            { id: 2, name: 'Tai nghe Sony WH-1000XM5', slug: 'sony-wh-1000xm5', imageUrl: 'https://via.placeholder.com/200x200?text=Sony+XM5', price: 6990000, originalPrice: 7490000 },
            { id: 3, name: 'Máy tính bảng iPad Air M2', slug: 'ipad-air-m2', imageUrl: 'https://via.placeholder.com/200x200?text=iPad+Air+M2', price: 17990000 },
            { id: 4, name: 'Đồng hồ thông minh Apple Watch Series 9', slug: 'apple-watch-series-9', imageUrl: 'https://via.placeholder.com/200x200?text=Watch+9', price: 10490000, originalPrice: 11990000 },
            { id: 5, name: 'Sạc nhanh Anker 65W', slug: 'sac-anker-65w', imageUrl: 'https://via.placeholder.com/200x200?text=Anker+65W', price: 590000, originalPrice: 750000 },
            { id: 6, name: 'Ốp lưng Spigen cho iPhone 15 Pro Max', slug: 'op-lung-iphone-15-spigen', imageUrl: 'https://via.placeholder.com/200x200?text=Op+lung', price: 350000 },
        ];
        setFeaturedProducts(dummyFeaturedProducts);
        
        setTimeout(() => {
          setLoading(false);
        }, 800);
      } catch (error) {
        console.error("Lỗi khi tải dữ liệu:", error);
        setLoading(false);
        setLoadingCategories(false);
      }
    };
    fetchData();
  }, []);

  // Hàm đệ quy để render danh mục và danh mục con cho trang chủ
const renderCategoryCard = (category) => (
  <div key={category.id} className="category-card">
    <Link 
      to={`/shop?categoryId=${category.id}`} 
      className="category-link"
      style={{ textDecoration: 'none', color: 'inherit' }}
    >
      <span className="category-icon">{category.icon || ''}</span>
      <h4 className="category-name">{category.name}</h4>
    </Link>

    {/* SUB MENU */}
    {category.children && category.children.length > 0 && (
      <ul className="category-submenu">
        {category.children.map(child => (
          <li key={child.id} className="category-submenu-item">
            <Link 
              to={`/shop?categoryId=${child.id}`} 
              style={{ textDecoration: 'none', color: 'inherit' }}
            >
              {child.name}
            </Link>
          </li>
        ))}
      </ul>
    )}
  </div>
);

  return (
    <>
      <style>{HomePageStyles}</style>

      <div className="homepage-container">

        {/* 2. Danh mục sản phẩm */}
        <section className="category-section">
          <h2 className="section-title">Khám phá theo danh mục</h2>
          {loadingCategories ? (
            <p className="loading-text">Đang tải danh mục...</p>
          ) : (
            <div className="category-grid">
              {categories.map(cat => renderCategoryCard(cat))}
            </div>
          )}
        </section>

    
      
      </div>
    </>
  );
}

export default HomePage;