// Minimal ambient declaration for expo-sqlite to satisfy TypeScript in this project
declare module 'expo-sqlite' {
  export type SQLResultSetRowList = { length: number; item: (i: number) => any; _array?: any[] };
  export type SQLResultSet = { rows: SQLResultSetRowList };
  export type SQLTransaction = {
    executeSql: (
      sqlStatement: string,
      args?: any[] | undefined,
      success?: ((tx: SQLTransaction, result: SQLResultSet) => void) | undefined,
      error?: ((tx: SQLTransaction, error: any) => boolean | void) | undefined
    ) => void;
  };

  export type Database = {
    transaction: (cb: (tx: SQLTransaction) => void, error?: (err: any) => void, success?: () => void) => void;
  };

  export function openDatabase(name?: string): Database;

  const _default: { openDatabase: (name?: string) => Database };
  export default _default;
}
