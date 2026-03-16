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

  let messages = List.empty<ContactMessage>();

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
};
