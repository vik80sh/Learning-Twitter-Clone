package twitter.demo.auth.controller;

import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import twitter.demo.auth.DTO.AuthResponse;
import twitter.demo.auth.DTO.LoginRequest;
import twitter.demo.auth.DTO.RegisterUserRequest;
import twitter.demo.auth.service.AuthService;
import twitter.demo.common.response.ApiResponse;

import java.security.Principal;

@Tag(name = "Auth Module", description = "Authentication and registration APIs")
@RequestMapping("/auth")
@RestController
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;

    @PostMapping("/login")
    public ResponseEntity<ApiResponse<AuthResponse>> login(@Validated @RequestBody LoginRequest loginRequest,
                                          HttpServletResponse response) {
        AuthResponse authResponse = authService.login(loginRequest, response);
        return ResponseEntity.ok(ApiResponse.success(authResponse, "Login Successfully", 200));
    }

    @PostMapping("/register")
    public ResponseEntity<ApiResponse<AuthResponse>> register(@Validated @RequestBody RegisterUserRequest userRequest,
                                            HttpServletResponse response) {
        AuthResponse authResponse = authService.register(userRequest, response);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.success(authResponse, "User registered successfully", 201));
    }

    @GetMapping("/me")
    public ResponseEntity<ApiResponse<AuthResponse>> getCurrentUser(Principal principal) {
        AuthResponse authResponse = authService.getCurrentUser(principal.getName());
        return ResponseEntity.ok(ApiResponse.success(authResponse, "Current user fetched successfully", 200));
    }

    @PostMapping("/refresh")
    public ResponseEntity<Void> refreshToken(HttpServletRequest request, HttpServletResponse response) {
        authService.refreshToken(request, response);
        return ResponseEntity.ok().build();
    }

    @PostMapping("/logout")
    public ResponseEntity<Void> logout(HttpServletResponse response) {
        authService.logout(response);
        return ResponseEntity.ok().build();
    }
}
