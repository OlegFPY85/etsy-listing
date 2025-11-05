import React from 'react';
import { ListingProps } from '../types';

const Listing: React.FC<ListingProps> = ({ items = [] }) => {
  const truncateTitle = (title: string): string => {
    if (title.length > 50) {
      return title.substring(0, 50) + '...';
    }
    return title;
  };

  const formatPrice = (currencyCode: string, price: string): string => {
    switch (currencyCode) {
      case 'USD':
        return `$${price}`;
      case 'EUR':
        return `€${price}`;
      default:
        return `${price} ${currencyCode}`;
    }
  };

  const getQuantityLevel = (quantity: number): string => {
    if (quantity <= 10) {
      return 'level-low';
    } else if (quantity <= 20) {
      return 'level-medium';
    } else {
      return 'level-high';
    }
  };

  const getQuantityText = (quantity: number): string => {
    return `${quantity} LEFT`;
  };

  if (!items || items.length === 0) {
    return null;
  }

  return (
    <div className="item-list">
      {items.map((item) => (
        <div key={item.listing_id} className="item">
          <div className="item-image">
            <a href={item.url} target="_blank" rel="noopener noreferrer">
              <img 
                src={item.MainImage.url_570xN} 
                alt={truncateTitle(item.title)}
              />
            </a>
          </div>
          <div className="item-details">
            <p className="item-title">{truncateTitle(item.title)}</p>
            <p className="item-price">
              {formatPrice(item.currency_code, item.price)}
            </p>
            <p className={`item-quantity ${getQuantityLevel(item.quantity)}`}>
              {getQuantityText(item.quantity)}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Listing;