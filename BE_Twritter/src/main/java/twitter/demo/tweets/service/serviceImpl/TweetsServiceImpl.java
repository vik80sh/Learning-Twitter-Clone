package twitter.demo.tweets.service.serviceImpl;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import twitter.demo.tweets.DTO.TweetsRequestDTO;
import twitter.demo.tweets.DTO.TweetsResponseDTO;
import twitter.demo.tweets.enitity.Tweets;
import twitter.demo.tweets.repository.TweetsRepository;
import twitter.demo.tweets.service.TweetsService;
import twitter.demo.user.entity.User;
import twitter.demo.user.repository.UserRepository;

import java.util.List;

@Service
@RequiredArgsConstructor
public class TweetsServiceImpl implements TweetsService {
    private final TweetsRepository tweetsRepository;
    private final UserRepository userRepository;

    @Override
    public void addTweets(TweetsRequestDTO tweetsRequest, String username) {
        User author = userRepository.findByUsername(username)
                .orElseThrow(() -> new IllegalArgumentException("User not found"));

        Tweets tweet = new Tweets();
        tweet.setAuthor(author);
        tweet.setContent(tweetsRequest.getContent().trim());
        tweetsRepository.save(tweet);
    }

    @Override
    public void deleteTweet(long id) {

    }

    @Override
    public List<TweetsResponseDTO> getTweets() {
        return tweetsRepository.findAllByOrderByCreatedAtDesc()
                .stream()
                .map(this::toResponse)
                .toList();
    }

    private TweetsResponseDTO toResponse(Tweets tweet) {
        return TweetsResponseDTO.builder()
                .id(tweet.getId())
                .content(tweet.getContent())
                .authorUsername(tweet.getAuthor().getUsername())
                .createdAt(tweet.getCreatedAt())
                .updatedAt(tweet.getUpdatedAt())
                .build();
    }
}
