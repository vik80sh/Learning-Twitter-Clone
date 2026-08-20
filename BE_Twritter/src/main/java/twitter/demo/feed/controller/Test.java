package twitter.demo.feed.controller;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import twitter.demo.common.response.ApiResponse;

@RestController
@RequestMapping("api/v1")
@CrossOrigin(origins = "http://localhost:5173", allowCredentials = "true")
public class Test {

    @GetMapping("/test")
    public ResponseEntity<ApiResponse<String>> testApi(){
        return  ResponseEntity.ok(ApiResponse.success(
                "Here Is Vikash",
                "Data Fetch Succussfully",
                HttpStatus.OK.value()
        ));
    }
}
