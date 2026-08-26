package twitter.demo.tweets.DTO;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Data;

@Data
public class TweetsRequestDTO {

    @NotBlank(message = "content is required")
    @Size(min=1, max=160, message = "content size most be less than 160 Char")
    private String content;
}
