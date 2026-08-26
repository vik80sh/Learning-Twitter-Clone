package twitter.demo.tweets.controller;

import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.*;
import lombok.RequiredArgsConstructor;
import twitter.demo.common.response.ApiResponse;
import twitter.demo.tweets.DTO.TweetsRequestDTO;
import twitter.demo.tweets.DTO.TweetsResponseDTO;
import twitter.demo.tweets.service.TweetsService;

import java.util.List;

@Controller
@RestController
@RequiredArgsConstructor
@RequestMapping(path = "/tweet")
public class TweetsController {

    private final TweetsService tweetsService;

    @GetMapping
    public ResponseEntity<ApiResponse<List<TweetsResponseDTO>>> getTweet(){
        List<TweetsResponseDTO> tweets= tweetsService.getTweets();
        return ResponseEntity.ok(ApiResponse.success(tweets, "Tweet Fetched Successful", HttpStatus.OK.value()));
    }
    @PostMapping
    public ResponseEntity<ApiResponse<String>> addTweet(
            @Valid @RequestBody TweetsRequestDTO tweetRequest,
            Authentication authentication) {
        tweetsService.addTweets(tweetRequest, authentication.getName());
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.success("Tweet created successfully", HttpStatus.CREATED.value()));
    }
}
