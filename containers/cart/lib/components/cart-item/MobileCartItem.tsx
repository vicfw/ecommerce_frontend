import { CartItemType } from "@/types/globalTypes";
import Image from "next/image";
import { Plus, Minus, Trash2, Loader } from "lucide-react";
import { useCartItem } from "./useCartItem";
import { cn } from "@/lib/utils";
import UI_Typography from "@/components/ui/typography/UI_Typography";
import { WarrantyText } from "@/components/warranty-text/WarrantyText";
import { Suspense } from "react";
import Link from "next/link";

type Props = {
  cartItem: CartItemType;
};

export const MobileCartItem = ({ cartItem }: Props) => {
  const { get, on } = useCartItem(
    cartItem.quantity,
    cartItem.product.availableQuantity ?? cartItem.product.quantity
  );

  return (
    <Suspense>
      <div className="border w-full flex-col gap-2 rounded shadow-sm py-3 px-3 md:hidden">
        <div className="flex gap-3">
          <Link
            href={
              cartItem.variantId ?? cartItem.variant?.id
                ? `/products/${cartItem.product.slug}?v=${cartItem.variantId ?? cartItem.variant?.id}`
                : `/products/${cartItem.product.slug}`
            }
            className="flex-shrink-0"
          >
            <Image
              src={
                cartItem.variant?.images?.[0] || cartItem.product.images?.[0] || ""
              }
              alt={cartItem.id.toString()}
              width={88}
              height={88}
              className="w-[88px] h-[88px] object-cover rounded"
            />
          </Link>
          <div className="flex w-full flex-col gap-1">
            <div className="flex w-full flex-col-reverse gap-1">
              <span className="reg10 text-gray-600">
                {cartItem.product.prName}
              </span>
              {cartItem.variant && !cartItem.variant.isDefault && (
                <span className="reg10 text-gray-600">{cartItem.variant.title}</span>
              )}
            </div>
            <h3 className="line-clamp-2 text-black">
              <span className="reg12">{cartItem.product.prName}</span>
            </h3>
            <WarrantyText />
            <div className="mt-2 flex items-center justify-between">
              <div className="flex items-center gap-2 px-2 py-1 border border-neutral-200 rounded-md">
                <Plus
                  size={16}
                  data-testid="cart-qty-inc"
                  className={cn(
                    "text-destructive cursor-pointer",
                    (get.updateCartLoading || get.updateAnonCartLoading) &&
                      "opacity-[0.5]"
                  )}
                  onClick={() =>
                    on.handleIncrementOrDecrementCartItem(
                      cartItem.productId,
                      true,
                      cartItem.variantId ?? cartItem.variant?.id
                    )
                  }
                />
                {get.updateAnonCartLoading || get.updateCartLoading ? (
                  <Loader className="text-neutral-500 animate-spin" size={16} />
                ) : (
                  <UI_Typography className="text-destructive text-sm">
                    {cartItem.quantity}
                  </UI_Typography>
                )}
                {cartItem.quantity <= 1 ? (
                  <Trash2
                    size={16}
                    className="text-destructive cursor-pointer"
                    onClick={() => on.deleteCartItemHandler(cartItem.id)}
                  />
                ) : (
                  <Minus
                    size={16}
                    data-testid="cart-qty-dec"
                    className={cn(
                      "text-destructive cursor-pointer",
                      (get.updateCartLoading || get.updateAnonCartLoading) &&
                        "opacity-[0.5]"
                    )}
                    onClick={() =>
                      on.handleIncrementOrDecrementCartItem(
                        cartItem.productId,
                        false,
                        cartItem.variantId ?? cartItem.variant?.id
                      )
                    }
                  />
                )}
              </div>
              <div className="flex items-center gap-2">
                <UI_Typography className="text-neutral-800 text-sm">
                  {cartItem.itemPrice.toLocaleString()} تومان
                </UI_Typography>
                <Trash2
                  size={16}
                  data-testid="cart-line-remove"
                  className="text-destructive cursor-pointer"
                  onClick={() => on.deleteCartItemHandler(cartItem.id)}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </Suspense>
  );
};
