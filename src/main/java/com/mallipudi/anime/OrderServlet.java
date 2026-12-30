package com.mallipudi.anime;

import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

import java.io.IOException;
import java.util.HashMap;
import java.util.Map;
import java.util.UUID;

@WebServlet("/api/orders")
public final class OrderServlet extends HttpServlet {
    @Override
    protected void doPost(HttpServletRequest req, HttpServletResponse res) throws IOException {
        req.setCharacterEncoding("UTF-8");
        res.setContentType("application/json;charset=UTF-8");
        res.setHeader("Cache-Control", "no-store");
        // This is a demo checkout: it does not charge cards or create real shipments.
        try {
            String raw = req.getParameter("items");
            if (raw == null || raw.length() > 400) throw new IllegalArgumentException();
            Map<String, Integer> items = new HashMap<>();
            for (String item : raw.split(",", -1)) {
                String[] parts = item.split(":", -1);
                if (parts.length != 2 || items.putIfAbsent(parts[0], Integer.parseInt(parts[1])) != null)
                    throw new IllegalArgumentException();
            }
            long total = Catalog.total(items);
            String reference = "MA-" + UUID.randomUUID().toString().substring(0, 8).toUpperCase();
            res.setStatus(HttpServletResponse.SC_CREATED);
            res.getWriter().printf("{\"reference\":\"%s\",\"total\":%d,\"demo\":true}", reference, total);
        } catch (IllegalArgumentException e) {
            res.setStatus(HttpServletResponse.SC_BAD_REQUEST);
            res.getWriter().write("{\"error\":\"Invalid shopping bag. Check items and quantities.\"}");
        }
    }
}
