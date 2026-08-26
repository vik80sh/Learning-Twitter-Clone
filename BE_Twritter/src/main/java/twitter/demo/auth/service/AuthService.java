package twitter.demo.auth.service;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import twitter.demo.auth.DTO.AuthResponse;
import twitter.demo.auth.DTO.LoginRequest;
import twitter.demo.auth.DTO.RegisterUserRequest;

public interface AuthService {
    AuthResponse login(LoginRequest loginRequest, HttpServletResponse response);
    AuthResponse register(RegisterUserRequest userRequest, HttpServletResponse response);
    AuthResponse getCurrentUser(String username);

    void refreshToken(HttpServletRequest request, HttpServletResponse response);

    void logout(HttpServletResponse response);

}
