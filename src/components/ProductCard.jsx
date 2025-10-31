import React from "react";

/**
 * ProductCard - minimal DOM, accessible markup, lazy images
 */
export default function ProductCard({ product }) {
  if (!product) return null;

  // create short title for alt/fallback
  const shortTitle = product.title.length > 60 ? product.title.slice(0, 57) + "..." : product.title;

  return (
    <article className="card" itemScope itemType="https://schema.org/Product">
      <div className="media">
        <img
          src={product.image}
          alt={shortTitle}
          loading="lazy"
          width="300"
          height="300"
          itemProp="image"
        />
      </div>

      <div className="card-body">
        <h3 className="product-title" itemProp="name">{product.title}</h3>
        <p className="product-category" itemProp="category">{product.category}</p>
        <p className="price" itemProp="offers" itemScope itemType="https://schema.org/Offer">
          <meta itemProp="priceCurrency" content="INR" />
          <span itemProp="price">₹{Math.round(product.price * 80)}</span>
        </p>
      </div>
    </article>
  );
}
