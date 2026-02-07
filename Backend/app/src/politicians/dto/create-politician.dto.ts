import { IsString, Length, Matches } from 'class-validator';

export class CreatePoliticianDto {
  @IsString()
  @Length(8, 8)
  @Matches(/^[1-9][0-9]{7}$/, {
    message: 'ID must be 8 digits and not start with 0',
  })
  id: string;

  @IsString()
  name: string;

  @IsString()
  party: string;
}
