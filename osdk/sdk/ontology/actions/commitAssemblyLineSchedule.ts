import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace commitAssemblyLineSchedule {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    endTimestamp: {
      displayName: 'EndTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    governorApprovalRequired: {
      displayName: 'GovernorApprovalRequired';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lineDesignation: {
      displayName: 'LineDesignation';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    policyId: {
      displayName: 'PolicyId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    scheduleId: {
      displayName: 'ScheduleId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    startTimestamp: {
      displayName: 'StartTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    totalWorkstations: {
      displayName: 'TotalWorkstations';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
   * Commits a proposed assembly line schedule after governor approval, transitioning the schedule state to :committed in the actor graph.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly endTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorApprovalRequired?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lineDesignation: ActionParam.PrimitiveType<'string'>;

    readonly policyId?: ActionParam.PrimitiveType<'string'> | null;

    readonly scheduleId: ActionParam.PrimitiveType<'string'>;

    readonly startTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly totalWorkstations?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Commits a proposed assembly line schedule after governor approval, transitioning the schedule state to :committed in the actor graph.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: commitAssemblyLineSchedule.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<commitAssemblyLineSchedule.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Commits a proposed assembly line schedule after governor approval, transitioning the schedule state to :committed in the actor graph.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} endTimestamp
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [governorApprovalRequired]
 * @param {ActionParam.PrimitiveType<"string">} lineDesignation
 * @param {ActionParam.PrimitiveType<"string">} [policyId]
 * @param {ActionParam.PrimitiveType<"string">} scheduleId
 * @param {ActionParam.PrimitiveType<"timestamp">} startTimestamp
 * @param {ActionParam.PrimitiveType<"integer">} [totalWorkstations]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface commitAssemblyLineSchedule extends ActionDefinition<commitAssemblyLineSchedule.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'commitAssemblyLineSchedule';
    description: 'Commits a proposed assembly line schedule after governor approval, transitioning the schedule state to :committed in the actor graph.';
    displayName: 'Commit Assembly Line Schedule';
    modifiedEntities: {
      AssemblyLineSchedule: {
        created: true;
        modified: false;
      };
    };
    parameters: commitAssemblyLineSchedule.ParamsDefinition;
    rid: 'ri.action.commit-assembly-line-schedule';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'commit-assembly-line-schedule';

    signatures: commitAssemblyLineSchedule.Signatures;
  };
  apiName: 'commitAssemblyLineSchedule';
  type: 'action';
  unsanitizedApiName: 'commit-assembly-line-schedule';
  osdkMetadata: typeof $osdkMetadata;
}

export const commitAssemblyLineSchedule: commitAssemblyLineSchedule = {
  apiName: 'commitAssemblyLineSchedule',
  type: 'action',
  unsanitizedApiName: 'commit-assembly-line-schedule',
  osdkMetadata: $osdkMetadata,
};
