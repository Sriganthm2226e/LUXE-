import React from 'react';

const Shop = () => {
  return (
    <div className="container animate-fade" style={{paddingTop: '120px', paddingBottom: '5rem'}}>
      <h1 className="luxury-text">LUXE Collections</h1>
      <p>Browse our entire premium catalog here.</p>
      {/* For demo, we can link back to home since Home is essentially the shop right now */}
      <div style={{marginTop: '2rem'}}>
        <p>The shop page is under refined curation. Please explore the Home page for featured collections.</p>
      </div>
    </div>
  );
};

export default Shop;
