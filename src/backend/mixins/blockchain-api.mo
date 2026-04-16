import Common "../types/common";
import BlockchainTypes "../types/blockchain";
import BlockchainLib "../lib/blockchain";
import List "mo:core/List";

mixin (
  chain : List.List<BlockchainTypes.Block>,
  transactions : List.List<BlockchainTypes.Transaction>,
) {
  public query func getBlocks() : async [BlockchainTypes.Block] {
    BlockchainLib.getBlocks(chain)
  };

  public query func getBlockchainStatus() : async BlockchainTypes.ChainStatus {
    BlockchainLib.getChainStatus(chain, 0)
  };
};
