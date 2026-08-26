package twitter.demo.tweets.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import twitter.demo.tweets.enitity.Tweets;

import java.util.List;

@Repository
public interface TweetsRepository extends JpaRepository<Tweets, Long> {
	List<Tweets> findAllByOrderByCreatedAtDesc();
}
