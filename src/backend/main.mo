import ReviewsAndContactLib "lib/reviews-and-contact";
import ReviewsAndContactApi "mixins/reviews-and-contact-api";

actor {
  let state = ReviewsAndContactLib.newState();

  include ReviewsAndContactApi(state);
};
