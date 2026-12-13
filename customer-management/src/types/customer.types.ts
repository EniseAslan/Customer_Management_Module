export enum CustomerType { Customer = "CUSTOMER", Supplier = "SUPPLIER", Both="BOTH" }

export enum Status { Active = "ACTIVE", Inactive = "INACTIVE" }

export interface Customer {
    id: number;
    name: string;
    taxNo: string;
    type: CustomerType;
    status: Status;
    groupId: number;
    groupName: string;
    city: string;
    email: string;
    phone: string;
    address: string;
}

export interface Group {
    id: number;
    name: string;
}

export type CustomerForm = Omit<Customer, 'id'>;



export const CustomerTypeLabels : Record<CustomerType, string> = {
    [CustomerType.Customer]: "Customer",
    [CustomerType.Supplier]: "Supplier",
    [CustomerType.Both]: "Both"
};

export const StatusLabels : Record<Status, string> = {
    [Status.Active]: "Active",
    [Status.Inactive]: "Inactive"
};

export const CUSTOMER_TYPE_OPTIONS = Object.values(CustomerType).map((value) => ({
  value,
  label: CustomerTypeLabels[value],
}));
export const STATUS_OPTIONS = Object.values(Status).map((value) => ({
  value,
  label: StatusLabels[value],
}));
