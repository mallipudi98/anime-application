package com.mallipudi.anime;

import org.junit.Test;
import static org.junit.Assert.assertEquals;
import java.util.Map;

public class CatalogTest {
    @Test public void appliesDeliveryForSmallBags() { assertEquals(998, Catalog.total(Map.of("moon-tee", 1))); }
    @Test public void freeDeliveryAtThreshold() { assertEquals(1798, Catalog.total(Map.of("moon-tee", 2))); }
    @Test public void calculatesMultipleItems() { assertEquals(3098, Catalog.total(Map.of("violet-figure", 1, "arc-tote", 1))); }
    @Test(expected=IllegalArgumentException.class) public void rejectsUnknownItems() { Catalog.total(Map.of("unknown", 1)); }
    @Test(expected=IllegalArgumentException.class) public void rejectsZeroQuantity() { Catalog.total(Map.of("moon-tee", 0)); }
    @Test(expected=IllegalArgumentException.class) public void rejectsExcessQuantity() { Catalog.total(Map.of("moon-tee", 11)); }
    @Test(expected=IllegalArgumentException.class) public void rejectsEmptyBag() { Catalog.total(Map.of()); }
}
