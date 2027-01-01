import { describe, expect, it } from 'vitest';
import { TableColumnsField, tableColumnIds, type ITableColumn } from './TableColumnsField.js';

const field = new TableColumnsField({ label: 'Columns', addLabel: 'Add column', rows: 'rows', value: [] });
const columns = (...ids: ITableColumn['id'][]): ITableColumn[] => ids.map((id) => ({ id, name: id }));

describe('TableColumnsField', () => {
    it('gives a new column an identifier that no other column has, whatever their order is', () => {
        expect(field.createColumn(columns('third', 'first'))).toEqual({ id: 'second', name: '' });
    });

    it('creates no column when the table is full', () => {
        expect(field.createColumn(columns(...tableColumnIds))).toBeUndefined();
    });

    it('refuses two columns that would show the same texts', () => {
        expect(field.schema.safeParse(columns('first', 'first')).success).toBe(false);
        expect(field.schema.safeParse(columns('second', 'first')).success).toBe(true);
    });
});
