export type DeletionTarget = { uid: string };

export type DeletionState<T> = {
  uid: string;
  submitted?: T;
  failed?: boolean;
};
