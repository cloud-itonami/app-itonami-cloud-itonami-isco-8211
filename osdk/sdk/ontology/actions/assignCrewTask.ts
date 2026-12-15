import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace assignCrewTask {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assignedAssemblerId: {
      displayName: 'AssignedAssemblerId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    completionStatus: {
      displayName: 'CompletionStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    estimatedDurationMinutes: {
      displayName: 'EstimatedDurationMinutes';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastUpdated: {
      displayName: 'LastUpdated';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    scheduleId: {
      displayName: 'ScheduleId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    taskDescription: {
      displayName: 'TaskDescription';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    taskId: {
      displayName: 'TaskId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Assigns a specific assembler to a crew task record and sets the completion status to in-progress.
   */
  export interface Params {
    readonly assignedAssemblerId: ActionParam.PrimitiveType<'string'>;

    readonly completionStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly estimatedDurationMinutes: ActionParam.PrimitiveType<'integer'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastUpdated?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly scheduleId?: ActionParam.PrimitiveType<'string'> | null;

    readonly taskDescription: ActionParam.PrimitiveType<'string'>;

    readonly taskId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Assigns a specific assembler to a crew task record and sets the completion status to in-progress.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: assignCrewTask.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<assignCrewTask.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Assigns a specific assembler to a crew task record and sets the completion status to in-progress.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} assignedAssemblerId
 * @param {ActionParam.PrimitiveType<"string">} [completionStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"integer">} estimatedDurationMinutes
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastUpdated]
 * @param {ActionParam.PrimitiveType<"string">} [scheduleId]
 * @param {ActionParam.PrimitiveType<"string">} taskDescription
 * @param {ActionParam.PrimitiveType<"string">} taskId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface assignCrewTask extends ActionDefinition<assignCrewTask.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'assignCrewTask';
    description: 'Assigns a specific assembler to a crew task record and sets the completion status to in-progress.';
    displayName: 'Assign Crew Task';
    modifiedEntities: {
      CrewTaskRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: assignCrewTask.ParamsDefinition;
    rid: 'ri.action.assign-crew-task';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'assign-crew-task';

    signatures: assignCrewTask.Signatures;
  };
  apiName: 'assignCrewTask';
  type: 'action';
  unsanitizedApiName: 'assign-crew-task';
  osdkMetadata: typeof $osdkMetadata;
}

export const assignCrewTask: assignCrewTask = {
  apiName: 'assignCrewTask',
  type: 'action',
  unsanitizedApiName: 'assign-crew-task',
  osdkMetadata: $osdkMetadata,
};
