import { getClientSideCookie, setClientSideCookie } from "@/lib/utils";
import { CartService } from "@/services/cartService";
import { OrderService } from "@/services/oderService";
import {
  CreateAnonCartBody,
  CreateCartBody,
} from "@/services/types/cartService.types";
import { useGlobalStore } from "@/store/globalStore";
import { CartItemType, Product, ProductVariant } from "@/types/globalTypes";
import {
  useMutation,
  useQueryClient,
  useSuspenseQuery,
} from "@tanstack/react-query";
import { AxiosError } from "axios";
import { useEffect, useState } from "react";
import { useProductDetailStore } from "./store/ProductDetailStore";
import { useSearchParams, useRouter } from "next/navigation";

const cartService = new CartService();

export const useProductDetail = (product: Product) => {
  const { setProductId } = useProductDetailStore();
  const isLoggedIn = Boolean(getClientSideCookie("jwt"));
  const searchParams = useSearchParams();
  const router = useRouter();
  const activeVariants = (product.variants ?? []).filter((variant) => variant.isActive);
  const initialVariant = (() => {
    const paramId = Number(searchParams.get("v"));
    if (paramId) {
      const found = activeVariants.find((variant) => variant.id === paramId);
      if (found) return found;
    }
    return activeVariants.find((variant) => variant.isDefault) ?? activeVariants[0] ?? null;
  })();
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | null>(initialVariant);
  const productImages = selectedVariant?.images?.length ? selectedVariant.images : product.images || [];

  const queryClient = useQueryClient();

  const {
    handleUpdateCartLength,
    handleUpdateAddedToCartModal,
    handleUpdateAlertModal,
  } = useGlobalStore();

  const { mutateAsync: addToCart, isPending: addToCartIsPending } = useMutation(
    {
      mutationFn: (data: CreateCartBody) =>
        cartService.createOrUpdateCart(data),
      onError: (err: unknown) => {
        if (err instanceof AxiosError) {
          const { cause } = err.response?.data;
          if (cause === "quantity limit") {
            handleUpdateAlertModal(true, "موجودی این محصول تمام شده است .");
          }
        }
      },
    }
  );

  const { mutateAsync: addToAnonCart, isPending: addToAnonCartIsPending } =
    useMutation({
      mutationFn: (data: CreateAnonCartBody) =>
        cartService.createOrUpdateAnonCart(data),
      onError: (err: unknown) => {
        if (err instanceof AxiosError) {
          const { cause } = err.response?.data;
          if (cause === "quantity limit") {
            handleUpdateAlertModal(true, "موجودی این محصول تمام شده است .");
          }
        }
      },
    });

  const { data: deliveryCostData } = useSuspenseQuery({
    queryKey: ["delivery-cost"],
    queryFn: () => {
      const orderService = new OrderService();
      return orderService.getDeliveryCost();
    },
    select: (data) => data.data.data,
  });

  // util functions
  const findCart = (
    cartItems: CartItemType[],
    productId: number,
    variantId?: number | null
  ): CartItemType | undefined => {
    return cartItems.find((cartItem) => cartItem.product.id === productId &&
      (variantId == null || cartItem.variantId === variantId));
  };

  const sumCartItemQuantity = (cartItems: CartItemType[]): number => {
    return cartItems.reduce((acc, cartItem) => acc + cartItem.quantity, 0) ?? 0;
  };

  // http handlers
  const handleAddToCart = async (productId: number) => {
    try {
      const { data } = await addToCart({
        increment: true,
        productId,
        deliveryCostId: deliveryCostData.id,
        variantId: selectedVariant?.id,
      });
      // invalidate cart
      queryClient.invalidateQueries({ queryKey: ["get-cart"] });

      const cartItems = data.data.cartItems;
      const cart = findCart(cartItems, productId, selectedVariant?.id);
      const cartLength = sumCartItemQuantity(cartItems);

      // store
      handleUpdateCartLength(cartLength);
      handleUpdateAddedToCartModal(true, cart);
    } catch (e) {}
  };

  const handleAddToAnonCart = async (productId: number) => {
    const anonCartId = getClientSideCookie("anonCartId");

    const { data } = await addToAnonCart({
      increment: true,
      productId,
      deliveryCostId: deliveryCostData.id,
      variantId: selectedVariant?.id,
    });

    queryClient.invalidateQueries({ queryKey: ["get-anon-cart"] });

    const cartItems = data.data.cartItems;
    if (!anonCartId) {
      setClientSideCookie("anonCartId", data.data.id);
    }
    const cart = findCart(cartItems, productId, selectedVariant?.id);
    const cartLength = sumCartItemQuantity(cartItems);

    handleUpdateCartLength(cartLength);
    handleUpdateAddedToCartModal(true, cart);
  };

  const handleClickOnAddToCartButton = (productId: number) => {
    if (isLoggedIn) {
      handleAddToCart(productId);
    } else {
      handleAddToAnonCart(productId);
    }
  };

  const handleSelectVariant = (variant: ProductVariant) => {
    setSelectedVariant(variant);
    const params = new URLSearchParams(searchParams.toString());
    params.set("v", String(variant.id));
    router.replace(`?${params.toString()}`, { scroll: false });
  };

  useEffect(() => {
    if (product.id) {
      setProductId(product.id);
    }
  }, [product.id]);

  const routerBack = () => {
    router.back();
  };

  return {
    on: { handleClickOnAddToCartButton, handleSelectVariant, routerBack },
    get: { addToAnonCartIsPending, addToCartIsPending, productImages, selectedVariant },
  };
};
