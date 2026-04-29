import CommonTypes "common";

module {
  public type Timestamp = CommonTypes.Timestamp;

  public type Review = {
    id : Nat;
    quote : Text;
    clientName : Text;
    titleOrCompany : Text;
    starRating : Nat; // 1–5
    createdAt : Timestamp;
  };

  public type ReviewInput = {
    quote : Text;
    clientName : Text;
    titleOrCompany : Text;
    starRating : Nat;
  };

  public type ContactSubmission = {
    id : Nat;
    name : Text;
    email : Text;
    message : Text;
    submittedAt : Timestamp;
  };

  public type ContactInput = {
    name : Text;
    email : Text;
    message : Text;
  };

  public type SubmitResult = {
    #ok : Nat;   // returns new record id
    #err : Text;
  };
};
