import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CrewTaskRecord } from './CrewTaskRecord.js';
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

export namespace SupplyCoordinationOrder {
  export type PropertyKeys =
    | 'createdAt'
    | 'deliveryWindowEnd'
    | 'deliveryWindowStart'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'logisticsPriority'
    | 'orderId'
    | 'partNumber'
    | 'quantityRequired'
    | 'taskId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly task: $SingleLinkAccessor<CrewTaskRecord>;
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
     *   display name: 'DeliveryWindowEnd'
     */
    readonly deliveryWindowEnd: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DeliveryWindowStart'
     */
    readonly deliveryWindowStart: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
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
     *   display name: 'LogisticsPriority'
     */
    readonly logisticsPriority: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OrderId'
     */
    readonly orderId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'PartNumber'
     */
    readonly partNumber: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'QuantityRequired'
     */
    readonly quantityRequired: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TaskId'
     */
    readonly taskId: $PropType['string'] | undefined;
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
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<SupplyCoordinationOrder, SupplyCoordinationOrder.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SupplyCoordinationOrder.Props = keyof SupplyCoordinationOrder.Props,
  > = $Osdk.Instance<SupplyCoordinationOrder, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SupplyCoordinationOrder.Props = keyof SupplyCoordinationOrder.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface SupplyCoordinationOrder extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'SupplyCoordinationOrder';
  primaryKeyApiName: 'orderId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: SupplyCoordinationOrder.ObjectSet;
    props: SupplyCoordinationOrder.Props;
    linksType: SupplyCoordinationOrder.Links;
    strictProps: SupplyCoordinationOrder.StrictProps;
    requiredProps: 'orderId';
    apiName: 'SupplyCoordinationOrder';
    description: 'A logistics order coordinating parts and materials delivery to the assembly line, managed by the supply-coordination robot.';
    displayName: 'Supply Coordination Order';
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
      task: $ObjectMetadata.Link<CrewTaskRecord, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'orderId';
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
       *   display name: 'DeliveryWindowEnd'
       */
      deliveryWindowEnd: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DeliveryWindowStart'
       */
      deliveryWindowStart: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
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
       *   display name: 'LogisticsPriority'
       */
      logisticsPriority: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OrderId'
       */
      orderId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PartNumber'
       */
      partNumber: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'QuantityRequired'
       */
      quantityRequired: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TaskId'
       */
      taskId: $PropertyDef<'string', 'nullable', 'single'>;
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
    };
    rid: 'ri.SupplyCoordinationOrder';
    status: 'ACTIVE';
    titleProperty: 'orderId';
    type: 'object';
    visibility: undefined;
  };
}

export const SupplyCoordinationOrder = {
  type: 'object',
  apiName: 'SupplyCoordinationOrder',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'orderId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.SupplyCoordinationOrder',
  },
} satisfies SupplyCoordinationOrder & { internalDoNotUseMetadata: { rid: string } } as SupplyCoordinationOrder;
