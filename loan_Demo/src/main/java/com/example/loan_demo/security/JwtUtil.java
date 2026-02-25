package com.example.loan_demo.security;

import io.jsonwebtoken.*;
import io.jsonwebtoken.security.Keys;
import org.springframework.stereotype.Component;

import java.security.Key;
import java.util.Date;

@Component
public class JwtUtil {

    // 🔥 FIXED SECRET KEY (MUST BE LONG)
    private static final String SECRET =
            "my-super-secure-secret-key-my-super-secure-secret-key";

    private final Key key = Keys.hmacShaKeyFor(SECRET.getBytes());

    private final long expiration = 1000 * 60 * 60 * 24; // 1 hour

    public String generateToken(String email, String role){
        return Jwts.builder()
                .setSubject(email)
                .claim("role", role)
                .setIssuedAt(new Date())
                .setExpiration(new Date(System.currentTimeMillis() + expiration))
                .signWith(key)
                .compact();
    }

    public String extractUsername(String token){
        return extractClaims(token).getSubject();
    }
    public String extractRole(String token){
        return extractClaims(token).get("role", String.class);
    }

    public Claims extractClaims(String token){
        return Jwts.parserBuilder()
                .setSigningKey(key)
                .build()
                .parseClaimsJws(token)
                .getBody();
    }

    public boolean validateToken(String token, String username){
        return extractUsername(token).equals(username)
                && !extractClaims(token).getExpiration().before(new Date());
    }
}
