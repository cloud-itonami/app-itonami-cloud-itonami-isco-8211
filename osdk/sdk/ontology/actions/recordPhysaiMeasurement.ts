import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordPhysaiMeasurement {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    capturedAt: {
      displayName: 'CapturedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    isCalibrated: {
      displayName: 'IsCalibrated';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    measuredValue: {
      displayName: 'MeasuredValue';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    measurementId: {
      displayName: 'MeasurementId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sensorNodeId: {
      displayName: 'SensorNodeId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    unitOfMeasure: {
      displayName: 'UnitOfMeasure';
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
   * Ingests a new physical-AI measurement from the physai_measure.py script into the ontology for governor evaluation.
   */
  export interface Params {
    readonly capturedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCalibrated?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly measuredValue: ActionParam.PrimitiveType<'double'>;

    readonly measurementId: ActionParam.PrimitiveType<'string'>;

    readonly sensorNodeId: ActionParam.PrimitiveType<'string'>;

    readonly unitOfMeasure: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Ingests a new physical-AI measurement from the physai_measure.py script into the ontology for governor evaluation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordPhysaiMeasurement.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordPhysaiMeasurement.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Ingests a new physical-AI measurement from the physai_measure.py script into the ontology for governor evaluation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [capturedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isCalibrated]
 * @param {ActionParam.PrimitiveType<"double">} measuredValue
 * @param {ActionParam.PrimitiveType<"string">} measurementId
 * @param {ActionParam.PrimitiveType<"string">} sensorNodeId
 * @param {ActionParam.PrimitiveType<"string">} unitOfMeasure
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordPhysaiMeasurement extends ActionDefinition<recordPhysaiMeasurement.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordPhysaiMeasurement';
    description: 'Ingests a new physical-AI measurement from the physai_measure.py script into the ontology for governor evaluation.';
    displayName: 'Record Physai Measurement';
    modifiedEntities: {
      PhysaiMeasurementRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: recordPhysaiMeasurement.ParamsDefinition;
    rid: 'ri.action.record-physai-measurement';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-physai-measurement';

    signatures: recordPhysaiMeasurement.Signatures;
  };
  apiName: 'recordPhysaiMeasurement';
  type: 'action';
  unsanitizedApiName: 'record-physai-measurement';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordPhysaiMeasurement: recordPhysaiMeasurement = {
  apiName: 'recordPhysaiMeasurement',
  type: 'action',
  unsanitizedApiName: 'record-physai-measurement',
  osdkMetadata: $osdkMetadata,
};
