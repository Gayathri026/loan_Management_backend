package com.example.loan_demo.service;
import com.example.loan_demo.entity.User;
import com.example.loan_demo.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.example.loan_demo.dto.LoginRequest;
import java.util.Optional;
import org.springframework.security.crypto.password.PasswordEncoder;
@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;
    public User login(LoginRequest request){

        Optional<User> userOptional = userRepository.findByEmail(request.getEmail());

        if(userOptional.isPresent()){
            User user = userOptional.get();

            if(passwordEncoder.matches(request.getPassword(), user.getPassword())){
                return user;
            }
        }

        return null;
    }

    // Save User (Register)
    public User saveUser(User user){

        user.setPassword(passwordEncoder.encode(user.getPassword()));

        if(user.getRole() == null || user.getRole().isEmpty()){
            user.setRole("USER");
        }

        return userRepository.save(user);
    }

    // Get User by ID
    public User getUserById(Long id){
        return userRepository.findById(id).orElse(null);
    }
}
