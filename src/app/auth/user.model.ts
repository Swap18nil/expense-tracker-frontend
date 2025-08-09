export type UserRole = 'user' | 'admin';

export class User {
  _id?: string;
  userName: string;
  email: string;
  password: string;
  role: UserRole;

  constructor(user?: Partial<User>) {
    this._id = user?._id;
    this.userName = user?.userName ? user.userName : '';
    this.email = user?.email ? user.email : '';
    this.password = user?.password ? user.password : '';
    this.role = user?.role ? user.role : 'user';
  }
}
