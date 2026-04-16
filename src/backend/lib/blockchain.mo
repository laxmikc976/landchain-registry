import Common "../types/common";
import BlockchainTypes "../types/blockchain";
import List "mo:core/List";
import Time "mo:core/Time";
import Nat "mo:core/Nat";
import Int "mo:core/Int";
import Text "mo:core/Text";
import Char "mo:core/Char";
import Nat32 "mo:core/Nat32";

module {

  // Pure-text hash using Nat32 XOR on character codes
  func hashText(t : Text) : Nat32 {
    var h : Nat32 = 2166136261;
    for (c in t.toIter()) {
      let code = c.toNat32();
      h := (h ^ code) *% 16777619;
    };
    h
  };

  public func computeHash(
    index : Nat,
    timestamp : Int,
    previousHash : Text,
    data : BlockchainTypes.BlockData,
  ) : Text {
    let parts = index.toText()
      # timestamp.toText()
      # previousHash
      # data.transactionId
      # data.landId
      # data.fromOwner
      # data.toOwner
      # data.action
      # data.timestamp.toText();
    let h = hashText(parts);
    h.toText()
  };

  public func validateChain(
    chain : List.List<BlockchainTypes.Block>,
  ) : Bool {
    let arr = chain.toArray();
    if (arr.size() == 0) return true;
    var i = 1;
    while (i < arr.size()) {
      let prev = arr[i - 1];
      let curr = arr[i];
      if (curr.previousHash != prev.hash) return false;
      let expected = computeHash(curr.index, curr.timestamp, curr.previousHash, curr.data);
      if (curr.hash != expected) return false;
      i += 1;
    };
    true
  };

  // Genesis block is lazily created when the first real block is added
  func getLastBlock(chain : List.List<BlockchainTypes.Block>) : ?BlockchainTypes.Block {
    chain.last()
  };

  public func createBlock(
    chain : List.List<BlockchainTypes.Block>,
    data : BlockchainTypes.BlockData,
  ) : BlockchainTypes.Block {
    let index = chain.size();
    let timestamp = Time.now();
    let previousHash = switch (getLastBlock(chain)) {
      case (?last) last.hash;
      case null "GENESIS";
    };
    let hash = computeHash(index, timestamp, previousHash, data);
    { index; timestamp; data; previousHash; hash }
  };

  public func addBlock(
    chain : List.List<BlockchainTypes.Block>,
    data : BlockchainTypes.BlockData,
  ) : BlockchainTypes.Block {
    let block = createBlock(chain, data);
    chain.add(block);
    block
  };

  public func getBlocks(
    chain : List.List<BlockchainTypes.Block>,
  ) : [BlockchainTypes.Block] {
    chain.toArray()
  };

  public func getChainStatus(
    chain : List.List<BlockchainTypes.Block>,
    _pendingCount : Nat,
  ) : BlockchainTypes.ChainStatus {
    let totalBlocks = chain.size();
    let lastBlockHash = switch (chain.last()) {
      case (?b) b.hash;
      case null "GENESIS";
    };
    {
      totalBlocks;
      pendingTransactions = 0;
      lastBlockHash;
      isValid = validateChain(chain);
    }
  };

  public func recordTransaction(
    transactions : List.List<BlockchainTypes.Transaction>,
    chain : List.List<BlockchainTypes.Block>,
    landId : Common.LandId,
    fromOwner : Common.UserId,
    toOwner : Common.UserId,
    action : Text,
  ) : Common.Result<BlockchainTypes.Transaction> {
    let now = Time.now();
    let txId = "TX-" # now.toText() # "-" # landId;
    let blockData : BlockchainTypes.BlockData = {
      transactionId = txId;
      landId;
      fromOwner = fromOwner.toText();
      toOwner = toOwner.toText();
      action;
      timestamp = now;
    };
    let block = addBlock(chain, blockData);
    let tx : BlockchainTypes.Transaction = {
      id = txId;
      landId;
      fromOwner;
      toOwner;
      transactionDate = now;
      blockIndex = block.index;
      blockHash = block.hash;
      status = #Confirmed;
    };
    transactions.add(tx);
    #ok(tx)
  };

  public func getTransactionsByLand(
    transactions : List.List<BlockchainTypes.Transaction>,
    landId : Common.LandId,
  ) : [BlockchainTypes.Transaction] {
    transactions.filter(func(tx) { tx.landId == landId }).toArray()
  };

  public func getTransactionHistory(
    transactions : List.List<BlockchainTypes.Transaction>,
  ) : [BlockchainTypes.Transaction] {
    transactions.toArray()
  };
};
