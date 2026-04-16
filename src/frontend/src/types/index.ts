// Re-export all backend types for use throughout the app
export type {
  LandRecord,
  Transaction,
  Block,
  BlockData,
  ChainStatus,
  User,
  Permission,
  LandInput,
  Error_,
  LandId,
  UserId,
  TransactionId,
  BlockIndex,
  Timestamp,
  Result,
  Result_1,
  Result_2,
  Result_3,
  Result_4,
} from "../backend";

export { LandStatus, TransactionStatus, UserRole } from "../backend";

// UI-specific types
export interface NavItem {
  label: string;
  path: string;
  icon: string;
}
