import React from 'react';
import { FaBoxes, FaClipboardList, FaUsers, FaChartLine } from 'react-icons/fa'; // Icons cho các cards

function Home() {
  // Styles chung
  const pageContainerStyle = {
    fontFamily: "'Inter', sans-serif", // Font chữ hiện đại
    color: '#34495e',
  };

  const headerStyle = {
    fontSize: '2.5em',
    marginBottom: '30px',
    color: '#2c3e50',
    borderBottom: '2px solid #e74c3c', // Đường gạch chân màu nhấn
    paddingBottom: '10px',
  };

  const cardsGridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', // Responsive grid
    gap: '25px',
    marginBottom: '40px',
  };

  const cardStyle = {
    backgroundColor: 'white',
    borderRadius: '12px',
    padding: '25px',
    boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
  };

  const cardHoverStyle = {
    transform: 'translateY(-5px)',
    boxShadow: '0 8px 25px rgba(0,0,0,0.15)',
  };

  const cardIconStyle = {
    fontSize: '2.5em',
    color: '#e74c3c', // Màu nhấn
    marginBottom: '15px',
    backgroundColor: '#fbe9e7', // Nền nhẹ cho icon
    padding: '10px',
    borderRadius: '50%',
  };

  const cardTitleStyle = {
    fontSize: '1.2em',
    fontWeight: '600',
    color: '#5a6d7d',
    marginBottom: '10px',
  };

  const cardValueStyle = {
    fontSize: '2.2em',
    fontWeight: '700',
    color: '#2c3e50',
  };

  const chartSectionStyle = {
    backgroundColor: 'white',
    borderRadius: '12px',
    padding: '30px',
    boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
    textAlign: 'center',
  };

  const chartTitleStyle = {
    fontSize: '1.8em',
    color: '#2c3e50',
    marginBottom: '20px',
    fontWeight: '600',
  };

  return (
    <div style={pageContainerStyle}>
      <h1 style={headerStyle}>Dashboard Overview</h1>

      {/* Section for Info Cards */}
      <div style={cardsGridStyle}>
        {/* Card 1: Total Products */}
        <div 
          style={cardStyle} 
          onMouseEnter={(e) => Object.assign(e.currentTarget.style, cardHoverStyle)}
          onMouseLeave={(e) => Object.assign(e.currentTarget.style, cardStyle)}
        >
          <FaBoxes style={cardIconStyle} />
          <h3 style={cardTitleStyle}>Total Products</h3>
          <p style={cardValueStyle}>1,234</p> {/* Số liệu giả */}
        </div>

        {/* Card 2: New Orders */}
        <div 
          style={cardStyle}
          onMouseEnter={(e) => Object.assign(e.currentTarget.style, cardHoverStyle)}
          onMouseLeave={(e) => Object.assign(e.currentTarget.style, cardStyle)}
        >
          <FaClipboardList style={cardIconStyle} />
          <h3 style={cardTitleStyle}>New Orders</h3>
          <p style={cardValueStyle}>78</p> {/* Số liệu giả */}
        </div>

        {/* Card 3: Total Users */}
        <div 
          style={cardStyle}
          onMouseEnter={(e) => Object.assign(e.currentTarget.style, cardHoverStyle)}
          onMouseLeave={(e) => Object.assign(e.currentTarget.style, cardStyle)}
        >
          <FaUsers style={cardIconStyle} />
          <h3 style={cardTitleStyle}>Total Users</h3>
          <p style={cardValueStyle}>567</p> {/* Số liệu giả */}
        </div>

        <div 
          style={cardStyle}
          onMouseEnter={(e) => Object.assign(e.currentTarget.style, cardHoverStyle)}
          onMouseLeave={(e) => Object.assign(e.currentTarget.style, cardStyle)}
        >
          <FaChartLine style={cardIconStyle} />
          <h3 style={cardTitleStyle}>Revenue Today</h3>
          <p style={cardValueStyle}>$1,250</p> {/* Số liệu giả */}
        </div>
      </div>

      {/* Section for a Chart Placeholder */}
      <div style={chartSectionStyle}>
        <h2 style={chartTitleStyle}>Sales Performance </h2>
       
      </div>
    </div>
  );
}

export default Home;