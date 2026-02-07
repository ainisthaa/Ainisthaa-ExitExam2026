import { PromiseStatus } from '../entities/promise.entity';

export class CreatePromiseDto {
  politician_id: string;
  description: string;
  date_announced: string;
  status: PromiseStatus;
}
