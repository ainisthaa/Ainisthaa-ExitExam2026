import { PromiseStatus } from '../entities/promise.entity';

export class CreatePromiseUpdateDto {
  update_date: string;
  description: string;
  status?: PromiseStatus;
}
