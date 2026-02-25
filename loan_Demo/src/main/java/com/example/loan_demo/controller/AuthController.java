package com.example.loan_demo.controller;

import com.example.loan_demo.dto.AuthRequest;
import com.example.loan_demo.dto.AuthResponse;
import com.example.loan_demo.entity.User;
import com.example.loan_demo.repository.UserRepository;
import com.example.loan_demo.security.JwtUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import org.springframework.security.crypto.password.PasswordEncoder;   // ← ADD THIS

import java.util.Optional;

@RestController
@RequestMapping("/auth")
public class AuthController {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private JwtUtil jwtUtil;

    @Autowired
    private PasswordEncoder passwordEncoder;
    @PostMapping("/register")
    public String register(@RequestBody User user){

        user.setPassword(passwordEncoder.encode(user.getPassword()));

        if(user.getRole() == null){
            user.setRole("CUSTOMER");
        }

        userRepository.save(user);

        return "User Registered Successfully";
    }

    @PostMapping("/login")
    public AuthResponse login(@RequestBody AuthRequest request){

        Optional<User> userOptional = userRepository.findByEmail(request.getEmail());

        if(userOptional.isPresent()){
            User user = userOptional.get();

            if(passwordEncoder.matches(request.getPassword(), user.getPassword())){

                // ✅ IMPORTANT CHANGE
                String token = jwtUtil.generateToken(user.getEmail(), user.getRole());


                return new AuthResponse(token);
            }
        }

        throw new RuntimeException("Invalid Email or Password");
    }

}   // ⭐ THIS WAS MISSING
