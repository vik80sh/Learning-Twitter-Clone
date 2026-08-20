package twitter.demo.auth;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import twitter.demo.common.authConfig.JwtUtils;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

@SpringBootTest
class JwtUtilsTest {

    @Autowired
    private JwtUtils jwtUtils;

    @Test
    void shouldGenerateAndValidateAccessToken() {
        String token = jwtUtils.generateAccessToken("user@example.com");

        assertTrue(jwtUtils.validateAccessToken(token));
        assertFalse(jwtUtils.validateRefreshToken(token));
        assertEquals("user@example.com", jwtUtils.extractEmailFromAccess(token));
    }

    @Test
    void shouldValidateRefreshTokenOnlyAsRefreshToken() {
        String token = jwtUtils.generateRefreshToken("user@example.com");

        assertTrue(jwtUtils.validateRefreshToken(token));
        assertFalse(jwtUtils.validateAccessToken(token));
        assertEquals("user@example.com", jwtUtils.extractEmailFromRefresh(token));
    }
}
