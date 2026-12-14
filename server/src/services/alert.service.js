
import Alert from "../models/Alert.js";

export const createPriceAlert = async (product) => {
  // Do nothing if the target price has not been reached
  if (product.currentPrice > product.targetPrice) {
    return null;
  }

  const currencySymbol =
    product.currency === "INR" ? "₹" : "$";

  const alert = await Alert.create({
    user: product.user,
    product: product._id,
    title: "Target price reached!",
    message: `${product.title} is now ${currencySymbol}${product.currentPrice}, at or below your target price of ${currencySymbol}${product.targetPrice}.`,
    currentPrice: product.currentPrice,
    targetPrice: product.targetPrice,
    currency: product.currency
  });

  return alert;
};
