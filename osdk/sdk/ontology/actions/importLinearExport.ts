import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace importLinearExport {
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    hasErrors: {
      displayName: 'HasErrors';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    ingestedAt: {
      displayName: 'IngestedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    isParityVerified: {
      displayName: 'IsParityVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    recordCount: {
      displayName: 'RecordCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    sourceFilename: {
      displayName: 'SourceFilename';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sourceFormat: {
      displayName: 'SourceFormat';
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
   * Ingest a Linear CSV or GraphQL JSON export file, creating an ingest record and populating issues.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hasErrors?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ingestedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly isParityVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly recordCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly sourceFilename: ActionParam.PrimitiveType<'string'>;

    readonly sourceFormat: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Ingest a Linear CSV or GraphQL JSON export file, creating an ingest record and populating issues.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: importLinearExport.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<importLinearExport.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Ingest a Linear CSV or GraphQL JSON export file, creating an ingest record and populating issues.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [hasErrors]
 * @param {ActionParam.PrimitiveType<"timestamp">} ingestedAt
 * @param {ActionParam.PrimitiveType<"boolean">} [isParityVerified]
 * @param {ActionParam.PrimitiveType<"integer">} [recordCount]
 * @param {ActionParam.PrimitiveType<"string">} sourceFilename
 * @param {ActionParam.PrimitiveType<"string">} sourceFormat
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface importLinearExport extends ActionDefinition<importLinearExport.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'importLinearExport';
    description: 'Ingest a Linear CSV or GraphQL JSON export file, creating an ingest record and populating issues.';
    displayName: 'Import Linear Export';
    modifiedEntities: {
      DandoriIngestRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: importLinearExport.ParamsDefinition;
    rid: 'ri.action.import-linear-export';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'import-linear-export';

    signatures: importLinearExport.Signatures;
  };
  apiName: 'importLinearExport';
  type: 'action';
  unsanitizedApiName: 'import-linear-export';
  osdkMetadata: typeof $osdkMetadata;
}

export const importLinearExport: importLinearExport = {
  apiName: 'importLinearExport',
  type: 'action',
  unsanitizedApiName: 'import-linear-export',
  osdkMetadata: $osdkMetadata,
};
