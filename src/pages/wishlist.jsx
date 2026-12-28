
import { useState,useEffect } from "react";
import { WishlistContext } from "./wishlistContext.jsx";

export function WishlistProvider({ children }) {
  const [wishlist, setWishlist] = useState(()=>{
   const wishitems= localStorage.getItem("wishlist")
   if(wishitems){
    return JSON.parse(wishitems)
  }
  return[]
  });
  
  useEffect(()=>{
    localStorage.setItem("wishlist",JSON.stringify(wishlist))
  },[wishlist])
  
  function addToWishlist(product) {
    setWishlist(previousWishlist => {
      const existing = previousWishlist.some(
        item => item.id === product.id
      );

      if (existing) {
        return previousWishlist;
      }

      return [...previousWishlist, product];
    });
  }
  function removeFromWishlist(id) {
    setWishlist(previousWishlist =>
      previousWishlist.filter(item => item.id !== id)
    );
  }
  return (
    <WishlistContext.Provider
      value={{
        wishlist,
        addToWishlist,
        removeFromWishlist
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
}


