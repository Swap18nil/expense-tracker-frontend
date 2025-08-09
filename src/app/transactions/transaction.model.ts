export type TransactionType = 'expense' | 'income';

export class Transaction {
  _id?: string;
  userId: string;
  amount: number;
  currency: string;
  date: string | Date;
  category: string;
  note: string;
  type: TransactionType;

  constructor(tx?: Partial<Transaction>) {
    this._id = tx?._id;
    this.userId = tx?.userId ? tx.userId : '';
    this.amount = tx?.amount !== undefined ? tx.amount : 0;
    this.currency = tx?.currency ? tx.currency : 'EUR';
    this.date = tx?.date ? tx.date : new Date().toISOString();
    this.category = tx?.category ? tx.category : '';
    this.note = tx?.note ? tx.note : '';
    this.type = tx?.type ? tx.type : 'expense';
  }
}
