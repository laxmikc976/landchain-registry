import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createActor } from "../backend";
import type { LandInput } from "../backend";
import type { LandId, UserId, UserRole } from "../types";

export function useGetAllLands() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["lands"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllLands();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetLandById(id: LandId | undefined) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["land", id],
    queryFn: async () => {
      if (!actor || !id) return null;
      return actor.getLandById(id);
    },
    enabled: !!actor && !isFetching && !!id,
  });
}

export function useSearchLands(query: string) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["lands", "search", query],
    queryFn: async () => {
      if (!actor || !query.trim()) return [];
      return actor.searchLands(query);
    },
    enabled: !!actor && !isFetching && query.trim().length > 0,
  });
}

export function useGetBlockchainStatus() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["blockchain-status"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getBlockchainStatus();
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 30_000,
  });
}

export function useGetBlocks() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["blocks"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getBlocks();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetTransactionHistory() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["transactions"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getTransactionHistory();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetTransactionsByLand(landId: LandId | undefined) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["transactions", "land", landId],
    queryFn: async () => {
      if (!actor || !landId) return [];
      return actor.getTransactionsByLand(landId);
    },
    enabled: !!actor && !isFetching && !!landId,
  });
}

export function useGetUserRole(userId: UserId | undefined) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["user-role", userId?.toString()],
    queryFn: async () => {
      if (!actor || !userId) return null;
      return actor.getUserRole(userId);
    },
    enabled: !!actor && !isFetching && !!userId,
  });
}

export function useGetPermissions(landId: LandId | undefined) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["permissions", landId],
    queryFn: async () => {
      if (!actor || !landId) return [];
      return actor.getPermissions(landId);
    },
    enabled: !!actor && !isFetching && !!landId,
  });
}

export function useRegisterLand() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (input: LandInput) => {
      if (!actor) throw new Error("Actor not available");
      return actor.registerLand(input);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["lands"] });
      queryClient.invalidateQueries({ queryKey: ["blocks"] });
      queryClient.invalidateQueries({ queryKey: ["blockchain-status"] });
    },
  });
}

export function useTransferOwnership() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      landId,
      newOwnerId,
      newOwnerName,
    }: { landId: LandId; newOwnerId: UserId; newOwnerName: string }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.transferOwnership(landId, newOwnerId, newOwnerName);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["lands"] });
      queryClient.invalidateQueries({ queryKey: ["transactions"] });
      queryClient.invalidateQueries({ queryKey: ["blocks"] });
      queryClient.invalidateQueries({ queryKey: ["blockchain-status"] });
    },
  });
}

export function useGrantPermission() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      userId,
      landId,
      accessLevel,
    }: { userId: UserId; landId: LandId; accessLevel: string }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.grantPermission(userId, landId, accessLevel);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["permissions"] });
    },
  });
}

export function useRevokePermission() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      userId,
      landId,
    }: { userId: UserId; landId: LandId }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.revokePermission(userId, landId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["permissions"] });
    },
  });
}

export function useSetUserRole() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      userId,
      role,
    }: { userId: UserId; role: UserRole }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.setUserRole(userId, role);
    },
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["user-role", variables.userId.toString()],
      });
    },
  });
}
