import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface LandInput {
    id: LandId;
    latitude: number;
    ownerName: string;
    documentUrl: string;
    area: number;
    imageUrl: string;
    longitude: number;
    price: number;
    location: string;
}
export type Timestamp = bigint;
export type Result_2 = {
    __kind__: "ok";
    ok: null;
} | {
    __kind__: "err";
    err: Error_;
};
export interface User {
    id: UserId;
    principal: Principal;
    name: string;
    role: UserRole;
    email: string;
}
export type Error_ = {
    __kind__: "InvalidInput";
    InvalidInput: string;
} | {
    __kind__: "NotFound";
    NotFound: null;
} | {
    __kind__: "Unauthorized";
    Unauthorized: null;
} | {
    __kind__: "AlreadyExists";
    AlreadyExists: null;
} | {
    __kind__: "BlockchainError";
    BlockchainError: string;
};
export interface ChainStatus {
    lastBlockHash: string;
    totalBlocks: bigint;
    isValid: boolean;
    pendingTransactions: bigint;
}
export type Result_1 = {
    __kind__: "ok";
    ok: User;
} | {
    __kind__: "err";
    err: Error_;
};
export type BlockIndex = bigint;
export interface Transaction {
    id: TransactionId;
    toOwner: UserId;
    status: TransactionStatus;
    transactionDate: Timestamp;
    blockHash: string;
    landId: LandId;
    blockIndex: BlockIndex;
    fromOwner: UserId;
}
export type Result_4 = {
    __kind__: "ok";
    ok: Permission;
} | {
    __kind__: "err";
    err: Error_;
};
export type UserId = Principal;
export type TransactionId = string;
export type Result = {
    __kind__: "ok";
    ok: Transaction;
} | {
    __kind__: "err";
    err: Error_;
};
export type Result_3 = {
    __kind__: "ok";
    ok: LandRecord;
} | {
    __kind__: "err";
    err: Error_;
};
export type LandId = string;
export interface BlockData {
    toOwner: string;
    action: string;
    landId: LandId;
    timestamp: Timestamp;
    fromOwner: string;
    transactionId: TransactionId;
}
export interface Block {
    data: BlockData;
    hash: string;
    timestamp: Timestamp;
    index: BlockIndex;
    previousHash: string;
}
export interface Permission {
    accessLevel: string;
    grantedAt: Timestamp;
    grantedBy: UserId;
    userId: UserId;
    landId: LandId;
}
export interface LandRecord {
    id: LandId;
    status: LandStatus;
    latitude: number;
    ownerName: string;
    documentUrl: string;
    ownerId: UserId;
    area: number;
    imageUrl: string;
    longitude: number;
    price: number;
    registeredAt: Timestamp;
    location: string;
}
export enum LandStatus {
    Disputed = "Disputed",
    Active = "Active",
    Transferred = "Transferred",
    Pending = "Pending"
}
export enum TransactionStatus {
    Confirmed = "Confirmed",
    Rejected = "Rejected",
    Pending = "Pending"
}
export enum UserRole {
    User = "User",
    Admin = "Admin"
}
export interface backendInterface {
    getAllLands(): Promise<Array<LandRecord>>;
    getBlockchainStatus(): Promise<ChainStatus>;
    getBlocks(): Promise<Array<Block>>;
    getLandById(id: LandId): Promise<LandRecord | null>;
    getPermissions(landId: LandId): Promise<Array<Permission>>;
    getTransactionHistory(): Promise<Array<Transaction>>;
    getTransactionsByLand(landId: LandId): Promise<Array<Transaction>>;
    getUserRole(userId: UserId): Promise<UserRole | null>;
    grantPermission(userId: UserId, landId: LandId, accessLevel: string): Promise<Result_4>;
    registerLand(input: LandInput): Promise<Result_3>;
    revokePermission(userId: UserId, landId: LandId): Promise<Result_2>;
    searchLands(searchQuery: string): Promise<Array<LandRecord>>;
    setUserRole(userId: UserId, role: UserRole): Promise<Result_1>;
    transferOwnership(landId: LandId, newOwnerId: UserId, newOwnerName: string): Promise<Result>;
    upsertUser(name: string, email: string): Promise<User>;
}
