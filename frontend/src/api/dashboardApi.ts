import api from './axiosInstance';

export type LowStockItem = {
    id: number
    productName: string
    quantity: number
    description: string | null
    type: string
    price: number
    warehouseId: number
}

export type DashboardSummary = {
    totalProducts: number
    totalUnits: number
    totalValue: number
    lowStockCount: number
    lowStockItems: LowStockItem[]
}


export async function getDashboardSummary() {
    const response = await api.get<DashboardSummary>('/dashboard/summary')
    return response.data
}

