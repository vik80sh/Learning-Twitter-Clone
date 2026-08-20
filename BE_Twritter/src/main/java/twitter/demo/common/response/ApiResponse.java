package twitter.demo.common.response;

import lombok.AccessLevel;
import lombok.AllArgsConstructor;
import lombok.Getter;

import java.time.LocalDateTime;

@Getter
@AllArgsConstructor(access = AccessLevel.PRIVATE)
public class ApiResponse<T> {
    private boolean success;
    private String message;
    private T data;
    private int status;
    private LocalDateTime timestamp;

    public static <T> ApiResponse<T> success(T data,String message, int status){
        return new ApiResponse<>(true, message,data, status, LocalDateTime.now());
    }
    public static <T> ApiResponse<T> success(String message, int status){
        return new ApiResponse<>(true,message, null, status, LocalDateTime.now());
    }
    public static <T> ApiResponse<T> failure(String message, int status){
        return new ApiResponse<>(false, message, null, status, LocalDateTime.now());
    }

}
