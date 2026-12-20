export enum RecordStatus {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
  DELETED = 'DELETED',
}

// DELETED is only reachable through the entities' delete() method.
export type EditableStatus = Exclude<RecordStatus, RecordStatus.DELETED>;

export const EDITABLE_STATUSES: EditableStatus[] = [
  RecordStatus.ACTIVE,
  RecordStatus.INACTIVE,
];
