import React from 'react'

function Sctiker() {
   const n = 8;
  const number = Array.from({ length: n }, (_, i) => i + 1);

  return (
    <div className="container my-4">
      <h2>Sctikers</h2>
      <div className="row g-3">
        {number.map((i) => (
          <div key={i} className="col-12 col-sm-6 col-md-4 col-lg-3">
            <div className="card h-100">
              <img
                src={`https://via.placeholder.com/300x200?text=Product+${i}`}
                className="card-img-top"
                alt={`Product ${i}`}
              />
              <div className="card-body">
                <h6 className="text-muted">Category</h6>
                <h5 className="card-title">Product Name {i}</h5>
                <p className="card-text fw-bold">$99.{i}</p>
                <button className="btn btn-primary btn-sm">Buy Now</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Sctiker