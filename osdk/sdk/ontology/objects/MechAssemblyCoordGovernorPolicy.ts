import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { AssemblyLineSchedule } from './AssemblyLineSchedule.js';
import type { PhysaiMeasurementRecord } from './PhysaiMeasurementRecord.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace MechAssemblyCoordGovernorPolicy {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'enforcementLevel'
    | 'executionMode'
    | 'governanceStatus'
    | 'industrialContinuityFloor'
    | 'lastModified'
    | 'measurementId'
    | 'policyId'
    | 'policyName'
    | 'updatedAt'
    | 'validationDigest'
    | 'workerSafetyThreshold';

  export interface Links {
    readonly gatedSchedules: AssemblyLineSchedule.ObjectSet;
    readonly governedPolicy: $SingleLinkAccessor<PhysaiMeasurementRecord>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EnforcementLevel'
     */
    readonly enforcementLevel: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IndustrialContinuityFloor'
     */
    readonly industrialContinuityFloor: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastModified'
     */
    readonly lastModified: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MeasurementId'
     */
    readonly measurementId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PolicyId'
     */
    readonly policyId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'PolicyName'
     */
    readonly policyName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'WorkerSafetyThreshold'
     */
    readonly workerSafetyThreshold: $PropType['double'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<
    MechAssemblyCoordGovernorPolicy,
    MechAssemblyCoordGovernorPolicy.ObjectSet
  > {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MechAssemblyCoordGovernorPolicy.Props = keyof MechAssemblyCoordGovernorPolicy.Props,
  > = $Osdk.Instance<MechAssemblyCoordGovernorPolicy, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MechAssemblyCoordGovernorPolicy.Props = keyof MechAssemblyCoordGovernorPolicy.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface MechAssemblyCoordGovernorPolicy extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'MechAssemblyCoordGovernorPolicy';
  primaryKeyApiName: 'policyId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: MechAssemblyCoordGovernorPolicy.ObjectSet;
    props: MechAssemblyCoordGovernorPolicy.Props;
    linksType: MechAssemblyCoordGovernorPolicy.Links;
    strictProps: MechAssemblyCoordGovernorPolicy.StrictProps;
    requiredProps: 'policyId';
    apiName: 'MechAssemblyCoordGovernorPolicy';
    description: 'A policy document enforced by the MechAssemblyCoordGovernor to gate actor decisions and ensure compliance with worker-safety and industrial-continuity requirements.';
    displayName: 'Governor Policy';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      gatedSchedules: $ObjectMetadata.Link<AssemblyLineSchedule, true>;
      governedPolicy: $ObjectMetadata.Link<PhysaiMeasurementRecord, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'policyId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EnforcementLevel'
       */
      enforcementLevel: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IndustrialContinuityFloor'
       */
      industrialContinuityFloor: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastModified'
       */
      lastModified: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MeasurementId'
       */
      measurementId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PolicyId'
       */
      policyId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PolicyName'
       */
      policyName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'WorkerSafetyThreshold'
       */
      workerSafetyThreshold: $PropertyDef<'double', 'nullable', 'single'>;
    };
    rid: 'ri.MechAssemblyCoordGovernorPolicy';
    status: 'ACTIVE';
    titleProperty: 'policyId';
    type: 'object';
    visibility: undefined;
  };
}

export const MechAssemblyCoordGovernorPolicy = {
  type: 'object',
  apiName: 'MechAssemblyCoordGovernorPolicy',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'policyId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.MechAssemblyCoordGovernorPolicy',
  },
} satisfies MechAssemblyCoordGovernorPolicy & {
  internalDoNotUseMetadata: { rid: string };
} as MechAssemblyCoordGovernorPolicy;
