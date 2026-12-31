"use-client";

import UI_Typography from "@/components/ui/typography/UI_Typography";
import { WarrantyText } from "@/components/warranty-text/WarrantyText";
import { cn } from "@/lib/utils";
import { useGlobalStore } from "@/store/globalStore";
import { CartItemType } from "@/types/globalTypes";
import { GripVertical, Loader, Minus, Plus, Trash2 } from "lucide-react";
import Image from "next/image";
import { useCartItem } from "./useCartItem";
import { Suspense } from "react";

type TCartItem = {
  isFirstItem: boolean;
  cartItem: CartItemType;
};

export const CartItem = (props: TCartItem) => {
  const { isFirstItem, cartItem } = props;
  const { cartLength } = useGlobalStore();
  const { get, on } = useCartItem(
    cartItem.quantity,
    cartItem.product.availableQuantity ?? cartItem.product.quantity
  );

  return (
    <Suspense>
      <div
        className={cn(
          "border border-neutral-200  px-[18px] py-[20px] last:rounded-b-md",
          isFirstItem && "rounded-t-md",
          !isFirstItem && "border-t-0"
        )}
      >
        {isFirstItem && (
          <header className="flex justify-between items-center">
            <div className="flex flex-col gap-2">
              <UI_Typography>سبد خرید شما</UI_Typography>
              <UI_Typography className="text-neutral-500">
                {cartLength} کالا
              </UI_Typography>
            </div>
            <div>
              <GripVertical color="#a1a3a8" />
            </div>
          </header>
        )}
        <section
          className={cn("flex gap-16 items-center", isFirstItem && "mt-7")}
        >
          <div className="flex flex-1 items-center gap-3">
            <Image
              width={120}
              height={120}
              src={cartItem.variant?.images?.[0] || cartItem.product.images?.[0] || ""}
              alt={cartItem.product.prName}
            />
            <div className="flex flex-col gap-2">
              <UI_Typography className="text-neutral-800">
                {cartItem.product.prName}
              </UI_Typography>
              {cartItem.variant && !cartItem.variant.isDefault && (
                <UI_Typography className="text-neutral-500 reg12">{cartItem.variant.title}</UI_Typography>
              )}
              <WarrantyText />
            </div>
          </div>
          <div className="flex flex-1  items-center px-2 py-2 border border-neutral-200 h-[40px] rounded-md justify-between max-w-[100px]">
            <Plus
              size={18}
              className={cn(
                "text-destructive cursor-pointer",
                (get.updateCartLoading || get.updateAnonCartLoading) &&
                  "opacity-[0.5]"
              )}
              onClick={() =>
                on.handleIncrementOrDecrementCartItem(cartItem.productId, true, cartItem.variantId ?? cartItem.variant?.id)
              }
            />

            {get.updateAnonCartLoading || get.updateCartLoading ? (
              <Loader className="text-neutral-500 animate-spin" />
            ) : (
              <UI_Typography className="text-destructive">
                {cartItem.quantity}
              </UI_Typography>
            )}
            {cartItem.quantity <= 1 ? (
              <Trash2
                size={18}
                className="text-destructive cursor-pointer"
                onClick={() => on.deleteCartItemHandler(cartItem.id)}
              />
            ) : (
              <Minus
                size={18}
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

          <div className="flex flex-[0.5]">
            <UI_Typography className="text-neutral-800">
              {cartItem.itemPrice.toLocaleString()} تومان
            </UI_Typography>
          </div>
          <div>
            <Trash2
              className="text-destructive cursor-pointer"
              onClick={() => on.deleteCartItemHandler(cartItem.id)}
            />
          </div>
        </section>
      </div>
    </Suspense>
  );
};
