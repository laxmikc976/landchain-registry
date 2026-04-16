import Common "common";

module {
  public type TransactionStatus = { #Pending; #Confirmed; #Rejected };

  public type Transaction = {
    id : Common.TransactionId;
    landId : Common.LandId;
    fromOwner : Common.UserId;
    toOwner : Common.UserId;
    transactionDate : Common.Timestamp;
    blockIndex : Common.BlockIndex;
    blockHash : Text;
    status : TransactionStatus;
  };

  public type BlockData = {
    transactionId : Common.TransactionId;
    landId : Common.LandId;
    fromOwner : Text;
    toOwner : Text;
    action : Text;
    timestamp : Common.Timestamp;
  };

  public type Block = {
    index : Common.BlockIndex;
    timestamp : Common.Timestamp;
    data : BlockData;
    previousHash : Text;
    hash : Text;
  };

  public type ChainStatus = {
    totalBlocks : Nat;
    pendingTransactions : Nat;
    lastBlockHash : Text;
    isValid : Bool;
  };
};
