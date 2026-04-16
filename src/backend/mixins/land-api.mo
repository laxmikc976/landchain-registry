import Common "../types/common";
import LandTypes "../types/land";
import BlockchainTypes "../types/blockchain";
import UserTypes "../types/user";
import LandLib "../lib/land";
import BlockchainLib "../lib/blockchain";
import List "mo:core/List";

mixin (
  lands : List.List<LandTypes.LandRecord>,
  transactions : List.List<BlockchainTypes.Transaction>,
  chain : List.List<BlockchainTypes.Block>,
  _permissions : List.List<UserTypes.Permission>,
) {
  public shared ({ caller }) func registerLand(input : LandTypes.LandInput) : async Common.Result<LandTypes.LandRecord> {
    LandLib.registerLand(lands, input, caller)
  };

  public shared ({ caller }) func transferOwnership(
    landId : Common.LandId,
    newOwnerId : Common.UserId,
    newOwnerName : Text,
  ) : async Common.Result<BlockchainTypes.Transaction> {
    switch (LandLib.transferOwnership(lands, landId, newOwnerId, newOwnerName)) {
      case (#err(e)) #err(e);
      case (#ok(_)) {
        BlockchainLib.recordTransaction(transactions, chain, landId, caller, newOwnerId, "TRANSFER")
      };
    }
  };

  public query func getLandById(id : Common.LandId) : async ?LandTypes.LandRecord {
    LandLib.getLandById(lands, id)
  };

  public query func getAllLands() : async [LandTypes.LandRecord] {
    LandLib.getAllLands(lands)
  };

  public query func searchLands(searchQuery : Text) : async [LandTypes.LandRecord] {
    LandLib.searchLands(lands, searchQuery)
  };

  public query func getTransactionsByLand(landId : Common.LandId) : async [BlockchainTypes.Transaction] {
    BlockchainLib.getTransactionsByLand(transactions, landId)
  };

  public query func getTransactionHistory() : async [BlockchainTypes.Transaction] {
    BlockchainLib.getTransactionHistory(transactions)
  };
};
