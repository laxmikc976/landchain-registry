import Common "common";

module {
  public type UserRole = { #Admin; #User };

  public type User = {
    id : Common.UserId;
    principal : Principal;
    name : Text;
    email : Text;
    role : UserRole;
  };

  public type Permission = {
    userId : Common.UserId;
    landId : Common.LandId;
    accessLevel : Text;
    grantedAt : Common.Timestamp;
    grantedBy : Common.UserId;
  };
};
