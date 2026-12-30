package com.mallipudi.anime;

import java.util.Map;

public final class Catalog {
    private Catalog() {}

    // Server-side prices, in INR. Never trust a price supplied by the browser.
    private static final Map<String, Integer> PRICES = Map.of(
        "moon-tee", 899, "fox-hoodie", 1699, "violet-figure", 2499, "ember-figure", 2199,
        "sakura-print", 499, "neon-print", 799, "arc-tote", 599, "star-pins", 349
    );

    public static long total(Map<String, Integer> items) {
        if (items == null || items.isEmpty() || items.size() > PRICES.size()) {
            throw new IllegalArgumentException("Select at least one valid item.");
        }
        long subtotal = 0;
        for (Map.Entry<String, Integer> entry : items.entrySet()) {
            Integer price = PRICES.get(entry.getKey());
            Integer quantity = entry.getValue();
            if (price == null || quantity == null || quantity < 1 || quantity > 10) {
                throw new IllegalArgumentException("Invalid item or quantity.");
            }
            subtotal += (long) price * quantity;
        }
        return subtotal + (subtotal >= 1499 ? 0 : 99);
    }
}
