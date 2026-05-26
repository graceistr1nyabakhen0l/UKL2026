export class CreateTransactionDto {
    appointmentId: number | undefined;
    medicineFee?: number;
    medicineDetails?: string; // Menampung catatan resep dari dokter
}