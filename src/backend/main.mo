import Array "mo:core/Array";
import Time "mo:core/Time";
import List "mo:core/List";

actor {
  type ContactMessage = {
    name : Text;
    email : Text;
    subject : Text;
    message : Text;
    timestamp : Time.Time;
  };

  type ArtworkFeedback = {
    name : Text;
    comment : Text;
    timestamp : Time.Time;
  };

  let messages = List.empty<ContactMessage>();
  let feedback = List.empty<ArtworkFeedback>();

  public shared ({ caller }) func submitContactMessage(name : Text, email : Text, subject : Text, message : Text) : async () {
    let contactMessage = {
      name;
      email;
      subject;
      message;
      timestamp = Time.now();
    };
    messages.add(contactMessage);
  };

  public query ({ caller }) func getAllMessages() : async [ContactMessage] {
    messages.toArray();
  };

  public shared ({ caller }) func submitArtworkFeedback(name : Text, comment : Text) : async () {
    let fb = {
      name;
      comment;
      timestamp = Time.now();
    };
    feedback.add(fb);
  };

  public query ({ caller }) func getArtworkFeedback() : async [ArtworkFeedback] {
    feedback.toArray();
  };
};
