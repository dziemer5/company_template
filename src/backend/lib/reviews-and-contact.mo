import List "mo:core/List";
import Time "mo:core/Time";
import Types "../types/reviews-and-contact";

module {
  public type State = {
    reviews : List.List<Types.Review>;
    contacts : List.List<Types.ContactSubmission>;
    var nextReviewId : Nat;
    var nextContactId : Nat;
  };

  public func newState() : State {
    {
      reviews = List.empty<Types.Review>();
      contacts = List.empty<Types.ContactSubmission>();
      var nextReviewId = 0;
      var nextContactId = 0;
    };
  };

  public func addReview(state : State, input : Types.ReviewInput) : Types.SubmitResult {
    if (input.starRating < 1 or input.starRating > 5) {
      return #err("Star rating must be between 1 and 5");
    };
    let id = state.nextReviewId;
    state.nextReviewId += 1;
    let review : Types.Review = {
      id;
      quote = input.quote;
      clientName = input.clientName;
      titleOrCompany = input.titleOrCompany;
      starRating = input.starRating;
      createdAt = Time.now();
    };
    state.reviews.add(review);
    #ok(id);
  };

  public func listReviews(state : State) : [Types.Review] {
    state.reviews.toArray();
  };

  public func submitContact(state : State, input : Types.ContactInput) : Types.SubmitResult {
    if (input.name.size() == 0) {
      return #err("Name is required");
    };
    if (input.email.size() == 0) {
      return #err("Email is required");
    };
    let id = state.nextContactId;
    state.nextContactId += 1;
    let submission : Types.ContactSubmission = {
      id;
      name = input.name;
      email = input.email;
      message = input.message;
      submittedAt = Time.now();
    };
    state.contacts.add(submission);
    #ok(id);
  };

  public func listContacts(state : State) : [Types.ContactSubmission] {
    state.contacts.toArray();
  };
};
