import Common "../types/common";
import UserTypes "../types/user";
import List "mo:core/List";
import Time "mo:core/Time";

module {
  public func getUserRole(
    users : List.List<UserTypes.User>,
    userId : Common.UserId,
  ) : ?UserTypes.UserRole {
    switch (users.find(func(u : UserTypes.User) : Bool { u.id == userId })) {
      case (?u) ?u.role;
      case null null;
    }
  };

  public func setUserRole(
    users : List.List<UserTypes.User>,
    userId : Common.UserId,
    role : UserTypes.UserRole,
    caller : Principal,
  ) : Common.Result<UserTypes.User> {
    // Only Admin callers can change roles
    switch (users.find(func(u : UserTypes.User) : Bool { u.id == caller })) {
      case null return #err(#Unauthorized);
      case (?callerUser) {
        switch (callerUser.role) {
          case (#Admin) {};
          case (_) return #err(#Unauthorized);
        };
      };
    };
    switch (users.findIndex(func(u : UserTypes.User) : Bool { u.id == userId })) {
      case null #err(#NotFound);
      case (?idx) {
        let old = users.at(idx);
        let updated : UserTypes.User = { old with role };
        users.put(idx, updated);
        #ok(updated)
      };
    }
  };

  public func upsertUser(
    users : List.List<UserTypes.User>,
    principal : Principal,
    name : Text,
    email : Text,
  ) : UserTypes.User {
    switch (users.findIndex(func(u : UserTypes.User) : Bool { u.id == principal })) {
      case (?idx) {
        let old = users.at(idx);
        let updated : UserTypes.User = { old with name; email };
        users.put(idx, updated);
        updated
      };
      case null {
        let newUser : UserTypes.User = {
          id = principal;
          principal;
          name;
          email;
          role = #User;
        };
        users.add(newUser);
        newUser
      };
    }
  };

  public func grantPermission(
    permissions : List.List<UserTypes.Permission>,
    userId : Common.UserId,
    landId : Common.LandId,
    accessLevel : Text,
    grantedBy : Common.UserId,
  ) : Common.Result<UserTypes.Permission> {
    // Remove existing permission for same userId+landId pair first
    let idxOpt = permissions.findIndex(func(p : UserTypes.Permission) : Bool {
      p.userId == userId and p.landId == landId
    });
    switch idxOpt {
      case (?idx) {
        let perm : UserTypes.Permission = {
          userId;
          landId;
          accessLevel;
          grantedAt = Time.now();
          grantedBy;
        };
        permissions.put(idx, perm);
        #ok(perm)
      };
      case null {
        let perm : UserTypes.Permission = {
          userId;
          landId;
          accessLevel;
          grantedAt = Time.now();
          grantedBy;
        };
        permissions.add(perm);
        #ok(perm)
      };
    }
  };

  public func revokePermission(
    permissions : List.List<UserTypes.Permission>,
    userId : Common.UserId,
    landId : Common.LandId,
    _caller : Common.UserId,
  ) : Common.Result<()> {
    let idxOpt = permissions.findIndex(func(p : UserTypes.Permission) : Bool {
      p.userId == userId and p.landId == landId
    });
    switch idxOpt {
      case null #err(#NotFound);
      case (?idx) {
        // Swap with last and remove last to avoid index shift issues
        let last = permissions.size() - 1;
        let lastItem = permissions.at(last);
        permissions.put(idx, lastItem);
        let _ = permissions.removeLast();
        #ok(())
      };
    }
  };

  public func getPermissions(
    permissions : List.List<UserTypes.Permission>,
    landId : Common.LandId,
  ) : [UserTypes.Permission] {
    let filtered = permissions.filter(func(p : UserTypes.Permission) : Bool { p.landId == landId });
    filtered.toArray()
  };
};
