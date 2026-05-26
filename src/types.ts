// ==========================================
// 1. ENDPOINT MASTER OBAT (/api/obat)
// ==========================================

export type GetObatUrl = 'http://localhost:3000/api/obat';
export interface ObatResponse {
    id: number;
    name: string;
    type: string;
    price: number;
    stock: number;
}

export type PostObatUrl = 'http://localhost:3000/api/obat';
export interface CreateObatDto {
    name: string;
    type: string;
    price: number;
    stock: number;
}

export type PutObatUrl = `http://localhost:3000/api/obat/${number}`;
export interface UpdateObatDto {
    name?: string;
    type?: string;
    price?: number;
    stock?: number;
}

export type DeleteObatUrl = `http://localhost:3000/api/obat/${number}`;


// ==========================================
// 2. ENDPOINT MASTER DOKTER (/api/dokter)
// ==========================================

export type GetDokterUrl = 'http://localhost:3000/api/dokter';
export interface DokterResponse {
    id: number;
    name: string;
    specialist: string;
    price: number;
    schedule: string;
}

export type PostDokterUrl = 'http://localhost:3000/api/dokter';
export interface CreateDokterDto {
    name: string;
    specialist: string;
    price: number;
    schedule: string;
}

export type PutDokterUrl = `http://localhost:3000/api/dokter/${number}`;


// ==========================================
// 3. ENDPOINT TRANSAKSI PASIEN (/api/transaction)
// ==========================================

export type PatchInputObatUrl = `http://localhost:3000/api/transaction/${number}/input-obat`;
export interface InputObatPayload {
    obatId: number;
    kuantitas: number;
}

export type GetTransactionUrl = 'http://localhost:3000/api/transaction';
export interface TransactionResponse {
    id: number;
    appointmentId: number;
    patientName: string;
    doctorId: number;
    doctorFee: number;
    obatId: number | null;
    medicineName: string | null;
    medicineQty: number;
    medicinePrice: number;
    medicineFee: number;
    totalAmount: number;
    status: 'PENDING' | 'PAID' | 'CANCELLED';
}