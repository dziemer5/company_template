import Types "../types/reviews-and-contact";
import Lib "../lib/reviews-and-contact";

mixin (state : Lib.State) {
  /// Add a new testimonial review. Returns the new review id on success.
  public func addReview(input : Types.ReviewInput) : async Types.SubmitResult {
    Lib.addReview(state, input);
  };

  /// Query all testimonial reviews for display on the frontend.
  public query func listReviews() : async [Types.Review] {
    Lib.listReviews(state);
  };

  /// Submit a contact form. Returns the new submission id on success.
  public func submitContact(input : Types.ContactInput) : async Types.SubmitResult {
    Lib.submitContact(state, input);
  };
};
