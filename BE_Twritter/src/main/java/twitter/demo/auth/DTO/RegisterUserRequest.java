package twitter.demo.auth.DTO;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Getter;
import lombok.Setter;

import java.util.Date;

@Getter
@Setter
public class RegisterUserRequest {

    @NotBlank
    @Size(min = 3, message = "username must be at least 3 characters")
    private String username;

    @NotBlank
    @Size(min = 4, message = "password must be at least 4 characters")
    private String password;

    @NotBlank
    private String name;

    private Date dateOfBirth;
}
