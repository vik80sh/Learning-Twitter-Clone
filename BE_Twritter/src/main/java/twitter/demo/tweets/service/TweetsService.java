package twitter.demo.tweets.service;

import twitter.demo.tweets.DTO.TweetsRequestDTO;
import twitter.demo.tweets.DTO.TweetsResponseDTO;

import java.util.List;

public interface TweetsService {
    void addTweets(TweetsRequestDTO tweetsRequest, String username);
    void deleteTweet(long id);
    List<TweetsResponseDTO> getTweets();
}
