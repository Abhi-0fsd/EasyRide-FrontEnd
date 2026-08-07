export interface BookingDTO {
  id?:number
  pickupLocation: string;
  startDate: string;
  endDate: string;
  totalAmount: number;
  bookingStatus: string;
  customerUsername: string;
  vehicleId: number;
  deliveryAddress:string;
}