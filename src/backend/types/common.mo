module {
  public type Timestamp = Int;
  public type UserId = Principal;
  public type LandId = Text;
  public type TransactionId = Text;
  public type BlockIndex = Nat;

  public type Error = {
    #NotFound;
    #Unauthorized;
    #AlreadyExists;
    #InvalidInput : Text;
    #BlockchainError : Text;
  };

  public type Result<T> = { #ok : T; #err : Error };
};
