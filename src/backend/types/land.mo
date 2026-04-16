import Common "common";

module {
  public type LandStatus = { #Active; #Transferred; #Disputed; #Pending };

  public type LandRecord = {
    id : Common.LandId;
    ownerId : Common.UserId;
    ownerName : Text;
    location : Text;
    latitude : Float;
    longitude : Float;
    area : Float;
    price : Float;
    imageUrl : Text;
    documentUrl : Text;
    registeredAt : Common.Timestamp;
    status : LandStatus;
  };

  public type LandInput = {
    id : Common.LandId;
    ownerName : Text;
    location : Text;
    latitude : Float;
    longitude : Float;
    area : Float;
    price : Float;
    imageUrl : Text;
    documentUrl : Text;
  };
};
