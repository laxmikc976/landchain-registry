import Common "../types/common";
import UserTypes "../types/user";
import UserLib "../lib/user";
import List "mo:core/List";

mixin (
  users : List.List<UserTypes.User>,
  permissions : List.List<UserTypes.Permission>,
) {
  public shared ({ caller }) func getUserRole(userId : Common.UserId) : async ?UserTypes.UserRole {
    ignore caller;
    UserLib.getUserRole(users, userId)
  };

  public shared ({ caller }) func setUserRole(userId : Common.UserId, role : UserTypes.UserRole) : async Common.Result<UserTypes.User> {
    UserLib.setUserRole(users, userId, role, caller)
  };

  public shared ({ caller }) func upsertUser(name : Text, email : Text) : async UserTypes.User {
    UserLib.upsertUser(users, caller, name, email)
  };

  public shared ({ caller }) func grantPermission(
    userId : Common.UserId,
    landId : Common.LandId,
    accessLevel : Text,
  ) : async Common.Result<UserTypes.Permission> {
    UserLib.grantPermission(permissions, userId, landId, accessLevel, caller)
  };

  public shared ({ caller }) func revokePermission(
    userId : Common.UserId,
    landId : Common.LandId,
  ) : async Common.Result<()> {
    UserLib.revokePermission(permissions, userId, landId, caller)
  };

  public query func getPermissions(landId : Common.LandId) : async [UserTypes.Permission] {
    UserLib.getPermissions(permissions, landId)
  };
};
