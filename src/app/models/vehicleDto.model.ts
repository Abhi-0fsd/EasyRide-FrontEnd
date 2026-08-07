import { VehicleImageDto } from "./VehicleImageDto.model";


export interface VehicleDto {
  vehicleId?: number | null;
  vehicleName: string;
  brand: string;
  model: string;
  vehicleNumber: string;
  rentPerDay: number;
  status: string;
  categoryId: number;
  categoryName: string;
  images: VehicleImageDto[];
}