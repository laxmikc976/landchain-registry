import Common "../types/common";
import LandTypes "../types/land";
import List "mo:core/List";
import Time "mo:core/Time";
import Text "mo:core/Text";

module {
  public func registerLand(
    lands : List.List<LandTypes.LandRecord>,
    input : LandTypes.LandInput,
    caller : Principal,
  ) : Common.Result<LandTypes.LandRecord> {
    // Validate ID uniqueness
    let existing = lands.find(func(l : LandTypes.LandRecord) : Bool { l.id == input.id });
    switch existing {
      case (?_) return #err(#AlreadyExists);
      case null {};
    };
    let record : LandTypes.LandRecord = {
      id = input.id;
      ownerId = caller;
      ownerName = input.ownerName;
      location = input.location;
      latitude = input.latitude;
      longitude = input.longitude;
      area = input.area;
      price = input.price;
      imageUrl = input.imageUrl;
      documentUrl = input.documentUrl;
      registeredAt = Time.now();
      status = #Active;
    };
    lands.add(record);
    #ok(record)
  };

  public func getLandById(
    lands : List.List<LandTypes.LandRecord>,
    id : Common.LandId,
  ) : ?LandTypes.LandRecord {
    lands.find(func(l : LandTypes.LandRecord) : Bool { l.id == id })
  };

  public func getAllLands(
    lands : List.List<LandTypes.LandRecord>,
  ) : [LandTypes.LandRecord] {
    lands.toArray()
  };

  public func searchLands(
    lands : List.List<LandTypes.LandRecord>,
    searchTerm : Text,
  ) : [LandTypes.LandRecord] {
    let lower = searchTerm.toLower();
    let filtered = lands.filter(func(l : LandTypes.LandRecord) : Bool {
      l.location.toLower().contains(#text lower) or
      l.ownerName.toLower().contains(#text lower) or
      l.id.toLower().contains(#text lower)
    });
    filtered.toArray()
  };

  public func transferOwnership(
    lands : List.List<LandTypes.LandRecord>,
    landId : Common.LandId,
    newOwnerId : Common.UserId,
    newOwnerName : Text,
  ) : Common.Result<LandTypes.LandRecord> {
    let idxOpt = lands.findIndex(func(l : LandTypes.LandRecord) : Bool { l.id == landId });
    switch idxOpt {
      case null #err(#NotFound);
      case (?idx) {
        let old = lands.at(idx);
        let updated : LandTypes.LandRecord = {
          old with
          ownerId = newOwnerId;
          ownerName = newOwnerName;
          status = #Transferred;
        };
        lands.put(idx, updated);
        #ok(updated)
      };
    }
  };
};
