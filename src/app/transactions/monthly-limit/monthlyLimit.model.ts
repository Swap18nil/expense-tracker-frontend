export class MonthlyLimit {
  _id?: string;
  userId: string | null;
  year: number;
  month: number; 
  limit: number;
  currency: string;

  constructor(data?: Partial<MonthlyLimit>) {
    this._id = data?._id;
    this.userId = data?.userId ? data.userId : '';
    this.year = data?.year !== undefined ? data.year : new Date().getFullYear();
    this.month = data?.month !== undefined ? data.month : new Date().getMonth() + 1;
    this.limit = data?.limit !== undefined ? data.limit : 0;
    this.currency = data?.currency ? data.currency : 'EUR';
  }
}
