export interface Customer {
    id: number;
    name: string;
    taxNo: string;
    type: string;
    status: string;
    groupId: number;
    groupName: string;
    city: string;
}

export interface Group {
    id: number;
    name: string;
}

export type CustomerForm = Omit<Customer, 'id'>;