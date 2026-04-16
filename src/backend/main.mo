import LandTypes "types/land";
import BlockchainTypes "types/blockchain";
import UserTypes "types/user";
import LandApi "mixins/land-api";
import BlockchainApi "mixins/blockchain-api";
import UserApi "mixins/user-api";
import List "mo:core/List";

actor {
  let lands = List.empty<LandTypes.LandRecord>();
  let transactions = List.empty<BlockchainTypes.Transaction>();
  let chain = List.empty<BlockchainTypes.Block>();
  let users = List.empty<UserTypes.User>();
  let permissions = List.empty<UserTypes.Permission>();

  include LandApi(lands, transactions, chain, permissions);
  include BlockchainApi(chain, transactions);
  include UserApi(users, permissions);
};
