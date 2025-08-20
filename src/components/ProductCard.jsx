"use client";
import React from "react";
import Image from "next/image";
const API_URL = process.env.NEXT_PUBLIC_API_URL?.replace(/\/api$/, "");
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "../components/ui/card";
import { Button } from "../components/ui/button";


export default function ProductCard({ product, onAddToCart }) {
  // Support product.images (array) and product.image (string)
  let imageUrl = Array.isArray(product.images) && product.images.length > 0
    ? product.images[0]
    : product.image;
  if (imageUrl && imageUrl.startsWith("/")) {
    imageUrl = `${API_URL}${imageUrl}`;
  }
  if (!imageUrl) {
    imageUrl = "https://via.placeholder.com/300x200?text=No+Image";
  }
  return (
    <Card className="flex flex-col h-full">
      <CardHeader className="p-0">
        <Image
          src={imageUrl}
          alt={product.name}
          width={300}
          height={200}
          className="object-cover rounded-t"
          priority
        />
      </CardHeader>
      <CardContent className="flex-1 flex flex-col justify-between p-4">
        <div>
          <CardTitle className="text-lg font-semibold">{product.name}</CardTitle>
          <CardDescription className="text-gray-500">{product.description}</CardDescription>
        </div>
      </CardContent>
      <CardFooter className="flex items-center justify-between p-4 pt-0">
        <span className="font-bold text-primary">${product.price}</span>
        <Button onClick={() => onAddToCart(product)} aria-label={`Add ${product.name} to cart`}>
          Add to Cart
        </Button>
      </CardFooter>
    </Card>
  );
}
