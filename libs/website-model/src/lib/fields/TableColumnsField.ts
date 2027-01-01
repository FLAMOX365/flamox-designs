// #region Imports

import { z } from 'zod';
import { CollectionField } from './CollectionField.js';
import { Field, type IFieldOptions } from './Field.js';
import { TextField } from './TextField.js';

// #endregion

/**
 * The identifiers a column of a table can have. They only tell the columns apart and say nothing about their order.
 *
 * @public
 */
export const tableColumnIds = Object.freeze(['first', 'second', 'third', 'fourth', 'fifth', 'sixth'] as const);

/**
 * The identifier of a column of a table.
 *
 * @public
 */
export type TableColumnId = (typeof tableColumnIds)[number];

/**
 * A column of a table. Its texts stand in every row under the identifier of the column.
 *
 * @public
 */
export interface ITableColumn {
    id: TableColumnId;
    name: string;
}

/**
 * Connects a column with its texts in the rows. It is assigned once and not a setting to fill in.
 *
 * @public
 */
export class TableColumnIdField extends Field<TableColumnId> {
    // #region Fields

    public readonly kind = 'column';

    // #endregion

    // #region Ctor

    constructor(options: IFieldOptions) {
        super(options);
    }

    // #endregion

    // #region Properties

    public get schema(): z.ZodType<TableColumnId> {
        return z.enum(tableColumnIds);
    }

    // #endregion

    // #region Methods

    public createValue(): TableColumnId {
        return tableColumnIds[0];
    }

    // #endregion
}

/**
 * Options of the columns of a table.
 *
 * @public
 */
export interface ITableColumnsFieldOptions extends IFieldOptions {
    readonly addLabel: string;
    /** The setting of the same block that holds the rows. */
    readonly rows: string;
    readonly value: readonly ITableColumn[];
}

/**
 * The columns of a table in their order. The column with the names of the rows is not one of them.
 *
 * @public
 */
export class TableColumnsField extends CollectionField<{ readonly id: TableColumnIdField; readonly name: TextField }> {
    // #region Fields

    public readonly rows: string;

    // #endregion

    // #region Ctor

    constructor({ rows, ...options }: ITableColumnsFieldOptions) {
        super({
            ...options,
            limit: tableColumnIds.length,
            fields: { id: new TableColumnIdField({ label: 'Column' }), name: new TextField({ label: 'Column heading', maxLength: 40 }) },
        });
        this.rows = rows;
    }

    // #endregion

    // #region Properties

    public override get schema(): z.ZodType<ITableColumn[]> {
        return super.schema.refine((columns) => new Set(columns.map(({ id }) => id)).size === columns.length, 'A column appears twice.');
    }

    // #endregion

    // #region Methods

    /**
     * Creates an empty column for the end of the table.
     *
     * @remarks The rows can still hold texts of a removed column with the same identifier, so empty them together with adding the column.
     *
     * @param columns - The columns the table already has.
     * @returns Nothing when the table is full.
     */
    public createColumn(columns: readonly ITableColumn[]): ITableColumn | undefined {
        const id = tableColumnIds.find((candidate) => !columns.some((column) => column.id === candidate));
        return id && { id, name: '' };
    }

    // #endregion
}
