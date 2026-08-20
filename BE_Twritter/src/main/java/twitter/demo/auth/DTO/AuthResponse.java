package twitter.demo.auth.DTO;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;

import java.util.Date;

@Getter
@Builder
@AllArgsConstructor
public class AuthResponse {
    private String name;
    private String username;
    private Date dateOfBirth;
}
