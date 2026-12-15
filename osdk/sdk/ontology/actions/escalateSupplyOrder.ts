import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace escalateSupplyOrder {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    deliveryWindowEnd: {
      displayName: 'DeliveryWindowEnd';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    deliveryWindowStart: {
      displayName: 'DeliveryWindowStart';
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
    logisticsPriority: {
      displayName: 'LogisticsPriority';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    orderId: {
      displayName: 'OrderId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    partNumber: {
      displayName: 'PartNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    quantityRequired: {
      displayName: 'QuantityRequired';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    taskId: {
      displayName: 'TaskId';
      multiplicity: false;
      nullable: true;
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
   * Flags a supply coordination order for governor review when delivery windows are at risk of violation.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly deliveryWindowEnd?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly deliveryWindowStart: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly logisticsPriority?: ActionParam.PrimitiveType<'double'> | null;

    readonly orderId: ActionParam.PrimitiveType<'string'>;

    readonly partNumber: ActionParam.PrimitiveType<'string'>;

    readonly quantityRequired: ActionParam.PrimitiveType<'integer'>;

    readonly taskId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Flags a supply coordination order for governor review when delivery windows are at risk of violation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: escalateSupplyOrder.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<escalateSupplyOrder.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Flags a supply coordination order for governor review when delivery windows are at risk of violation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [deliveryWindowEnd]
 * @param {ActionParam.PrimitiveType<"timestamp">} deliveryWindowStart
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} [logisticsPriority]
 * @param {ActionParam.PrimitiveType<"string">} orderId
 * @param {ActionParam.PrimitiveType<"string">} partNumber
 * @param {ActionParam.PrimitiveType<"integer">} quantityRequired
 * @param {ActionParam.PrimitiveType<"string">} [taskId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface escalateSupplyOrder extends ActionDefinition<escalateSupplyOrder.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'escalateSupplyOrder';
    description: 'Flags a supply coordination order for governor review when delivery windows are at risk of violation.';
    displayName: 'Escalate Supply Order';
    modifiedEntities: {
      SupplyCoordinationOrder: {
        created: true;
        modified: false;
      };
    };
    parameters: escalateSupplyOrder.ParamsDefinition;
    rid: 'ri.action.escalate-supply-order';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'escalate-supply-order';

    signatures: escalateSupplyOrder.Signatures;
  };
  apiName: 'escalateSupplyOrder';
  type: 'action';
  unsanitizedApiName: 'escalate-supply-order';
  osdkMetadata: typeof $osdkMetadata;
}

export const escalateSupplyOrder: escalateSupplyOrder = {
  apiName: 'escalateSupplyOrder',
  type: 'action',
  unsanitizedApiName: 'escalate-supply-order',
  osdkMetadata: $osdkMetadata,
};
