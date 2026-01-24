export interface Account {
  id: string;
  name: string;
  email: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateAccountDTO {
  name: string;
  email: string;
}

export interface UpdateAccountDTO {
  name?: string;
  email?: string;
}
