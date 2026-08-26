package twitter.demo.auth.service.impl;

import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseCookie;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.beans.factory.annotation.Value;
import twitter.demo.auth.DTO.AuthResponse;
import twitter.demo.auth.DTO.LoginRequest;
import twitter.demo.auth.DTO.RegisterUserRequest;
import twitter.demo.auth.service.AuthService;
import twitter.demo.common.authConfig.JwtUtils;
import twitter.demo.common.exception.CustomException;
import twitter.demo.user.entity.User;
import twitter.demo.user.repository.UserRepository;

import java.util.Arrays;
import java.time.Duration;

@Service
@RequiredArgsConstructor
public class AuthServiceImpl implements AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtils jwtUtils;

    @Value("${app.auth.cookie-secure:false}")
    private boolean secureCookies;

    @Value("${app.auth.cookie-same-site:Lax}")
    private String cookieSameSite;

    @Override
    public AuthResponse login(LoginRequest loginRequest, HttpServletResponse response) {
        String username = loginRequest.getUsername().trim();
        String password = loginRequest.getPassword();

        User user = userRepository.findByUsername(username)
                .orElse(null);

        if (user == null || !passwordEncoder.matches(password, user.getPassword())) {
            throw new CustomException("Username or password is incorrect", HttpStatus.UNAUTHORIZED);
        }

        AuthResponse authResponse = AuthResponse.builder()
                .name(user.getName())
                .dateOfBirth(user.getDateOfBirth())
                .username(user.getUsername())
                .build();

        setAuthCookies(user.getUsername(), response);
        return authResponse;
    }

    @Override
    public AuthResponse register(RegisterUserRequest userRequest, HttpServletResponse response) {
        String username = userRequest.getUsername().trim();

        if (userRepository.existsByUsername(username)) {
            throw new CustomException("User name is already exist", HttpStatus.CONFLICT);
        }

        User user = new User();
        user.setUsername(username);
        user.setName(userRequest.getName().trim());
        user.setPassword(passwordEncoder.encode(userRequest.getPassword()));
        user.setDateOfBirth(userRequest.getDateOfBirth());
        userRepository.save(user);
        setAuthCookies(user.getUsername(), response);

        return AuthResponse.builder()
                .username(user.getUsername())
                .name(user.getName())
                .dateOfBirth(user.getDateOfBirth())
                .build();
    }

    @Override
    public AuthResponse getCurrentUser(String username) {
    User user = userRepository.findByUsername(username)
        .orElseThrow(() -> new CustomException("User not found", HttpStatus.NOT_FOUND));

    return AuthResponse.builder()
        .username(user.getUsername())
        .name(user.getName())
        .dateOfBirth(user.getDateOfBirth())
        .build();
    }

    @Override
    public void refreshToken(HttpServletRequest request, HttpServletResponse response) {
        String refreshToken = extractCookie(request);

        if (refreshToken == null || !jwtUtils.validateRefreshToken(refreshToken)) {
            clearCookie("access_token", response);
            clearCookie("refresh_token", response);
            throw new CustomException("Invalid or expired refresh token", HttpStatus.UNAUTHORIZED);
        }

        String username = jwtUtils.extractEmailFromRefresh(refreshToken);
        if (userRepository.findByUsername(username).isEmpty()) {
            clearCookie("access_token", response);
            clearCookie("refresh_token", response);
            throw new CustomException("User account no longer exists", HttpStatus.UNAUTHORIZED);
        }

        setAuthCookies(username, response);
    }

    @Override
    public void logout(HttpServletResponse response) {
        clearCookie("access_token", response);
        clearCookie("refresh_token", response);
    }

    private void setAuthCookies(String email, HttpServletResponse response) {
        String accessToken = jwtUtils.generateAccessToken(email);
        String refreshToken = jwtUtils.generateRefreshToken(email);
        int accessCookieMaxAge = jwtUtils.getJwtExpirationMs() / 1000;
        int refreshCookieMaxAge = (int) (jwtUtils.getRefreshExpirationMs() / 1000);

        addCookie(response, "access_token", accessToken, accessCookieMaxAge);
        addCookie(response, "refresh_token", refreshToken, refreshCookieMaxAge);
    }

    private void addCookie(HttpServletResponse response, String name, String value, int maxAgeSeconds) {
        ResponseCookie cookie = ResponseCookie.from(name, value)
                .httpOnly(true)
                .secure(secureCookies)
                .path("/")
                .maxAge(Duration.ofSeconds(maxAgeSeconds))
                .sameSite(cookieSameSite)
                .build();
        response.addHeader("Set-Cookie", cookie.toString());
    }

    private void clearCookie(String name, HttpServletResponse response) {
        ResponseCookie cookie = ResponseCookie.from(name, "")
            .httpOnly(true)
            .secure(secureCookies)
            .path("/")
            .maxAge(Duration.ZERO)
            .sameSite(cookieSameSite)
            .build();
        response.addHeader("Set-Cookie", cookie.toString());
    }

    private String extractCookie(HttpServletRequest request) {
        if (request.getCookies() == null) {
            return null;
        }

        return Arrays.stream(request.getCookies())
                .filter(cookie -> "refresh_token".equals(cookie.getName()))
                .map(Cookie::getValue)
                .findFirst()
                .orElse(null);
    }
}
