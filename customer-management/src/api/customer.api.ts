import type { Customer, CustomerForm, Group } from '../types/customer.types';

const BASE_URL = 'http://localhost:3004';

async function request<T>(path: string, options?: RequestInit): Promise<T> {
    const res = await fetch(`${BASE_URL}${path}`, options);
    if (!res.ok) {
        throw new Error(`Server error: ${res.status}`);
    }
    return res.json() as Promise<T>;
}

export const getCustomers = () => request<Customer[]>('/customers');

export const getCustomer = (id: number) => request<Customer>(`/customers/${id}`);

export const getGroups = () => request<Group[]>('/groups');

const jsonHeaders = {
    'Content-Type': 'application/json'
};

export const createCustomer = (data: CustomerForm) =>
    request<Customer>('/customers', {
        method: 'POST',
        headers: jsonHeaders,
        body: JSON.stringify(data)
    });

export const updateCustomer = (id: number, data: CustomerForm) =>
    request<Customer>(`/customers/${id}`, {
        method: 'PUT',
        headers: jsonHeaders,
        body: JSON.stringify(data)
    });

export const deleteCustomer = (id: number) =>
    request<Record<string, never>>(`/customers/${id}`, {
        method: 'DELETE'

    });

export const createGroup = (data: Omit<Group, 'id'>) =>
    request<Group>('/groups', {
        method: 'POST',
        headers: jsonHeaders,
        body: JSON.stringify(data),
    });