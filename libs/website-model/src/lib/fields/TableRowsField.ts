// #region Imports

import { z } from 'zod';
import { CollectionField } from './CollectionField.js';
import type { IFieldOptions } from './Field.js';
import { tableColumnIds, type TableColumnId } from './TableColumnsField.js';
import { TextField } from './TextField.js';

// #endregion

/**
 * A row of a table: its name and one text per column. A text whose column does not exist stays invisible.
 *
 * @public
 */
export type TableRow = { name: string } & Record<TableColumnId, string>;

/**
 * Options of the rows of a table.
 *
 * @public
 */
export interface ITableRowsFieldOptions extends IFieldOptions {
    readonly addLabel: string;
    readonly limit: number;
    /** The label of the name of a row. */
    readonly nameLabel: string;
    /** The setting of the same block that holds the columns. */
    readonly columns: string;
    readonly value: readonly TableRow[];
}

/**
 * The rows of a table. Which texts of a row count depends on the columns.
 *
 * @public
 */
export class TableRowsField extends CollectionField<Readonly<Record<keyof TableRow, TextField>>> {
    // #region Fields

    public readonly columns: string;

    // #endregion

    // #region Ctor

    constructor({ columns, nameLabel, ...options }: ITableRowsFieldOptions) {
        const text = new TextField({ label: 'Text in the column', maxLength: 40 });
        super({
            ...options,
            fields: {
                name: new TextField({ label: nameLabel, maxLength: 80 }),
                ...(Object.fromEntries(tableColumnIds.map((id) => [id, text])) as Record<TableColumnId, TextField>),
            },
        });
        this.columns = columns;
    }

    // #endregion

    // #region Properties

    /** Rows of an older version have no text yet for the columns that did not exist then. */
    public override get schema(): z.ZodType<TableRow[]> {
        const { name, ...texts } = this.fields;
        const shape = Object.fromEntries(Object.entries(texts).map(([id, field]) => [id, field.schema.default('')]));
        return z.array(z.object({ name: name.schema, ...shape })).max(this.limit) as unknown as z.ZodType<TableRow[]>;
    }

    // #endregion
}

/**
 * Creates a row of a table.
 *
 * @param name - The name of the row.
 * @param texts - The texts in the order of the initial columns.
 *
 * @public
 */
export function tableRow(name: string, ...texts: readonly string[]): TableRow {
    return { name, ...(Object.fromEntries(tableColumnIds.map((id, index) => [id, texts[index] ?? ''])) as Record<TableColumnId, string>) };
}
