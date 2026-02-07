import { Controller, Get, Post } from '@nestjs/common';
import { AppService } from './app.service';
import { PoliticiansService } from './politicians/politicians.service';
import { CampaignsService } from './campaigns/campaigns.service';
import { PromisesService } from './promises/promises.service';
import { CreatePoliticianDto } from './politicians/dto/create-politician.dto';
import { CreateCampaignDto } from './campaigns/dto/create-campaign.dto';
import { CreatePromiseDto } from './promises/dto/create-promise.dto';
import { PromiseStatus } from './promises/entities/promise.entity';

@Controller()
export class AppController {
  constructor(
    private readonly appService: AppService,
    private readonly politiciansService: PoliticiansService,
    private readonly campaignsService: CampaignsService,
    private readonly promisesService: PromisesService,
  ) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Post('seed')
  async seed() {
    const politicians: CreatePoliticianDto[] = [
      { id: '10000001', name: 'Alice Voter', party: 'Future Party' },
      { id: '20000002', name: 'Bob Senator', party: 'Traditional Party' },
      { id: '30000003', name: 'Charlie Rep', party: 'Green Party' },
      { id: '40000004', name: 'Diana Governor', party: 'Liberty Party' },
      { id: '50000005', name: 'Evan Mayor', party: 'Tech Party' },
    ];

    for (const p of politicians) {
      await this.politiciansService.create(p);
    }

    const campaigns: CreateCampaignDto[] = [
      { year: 2025, constituency: 'Bangkok District 1' },
      { year: 2025, constituency: 'Chiang Mai District 1' },
      { year: 2025, constituency: 'Phuket District 1' },
      { year: 2025, constituency: 'Khon Kaen District 1' },
      { year: 2025, constituency: 'Songkhla District 1' },
    ];

    for (const c of campaigns) {
      await this.campaignsService.create(c);
    }

    const promises: CreatePromiseDto[] = [
      {
        politician_id: '10000001',
        description: 'Free Wi-Fi for all',
        date_announced: '2025-01-01',
        status: PromiseStatus.NOT_STARTED,
      },
      {
        politician_id: '10000001',
        description: 'Build new park',
        date_announced: '2025-02-01',
        status: PromiseStatus.IN_PROGRESS,
      },
      {
        politician_id: '20000002',
        description: 'Lower taxes',
        date_announced: '2025-01-10',
        status: PromiseStatus.SILENT,
      },
      {
        politician_id: '20000002',
        description: 'Fix roads',
        date_announced: '2025-03-01',
        status: PromiseStatus.NOT_STARTED,
      },
      {
        politician_id: '30000003',
        description: 'Plant 1M trees',
        date_announced: '2025-01-20',
        status: PromiseStatus.IN_PROGRESS,
      },
      {
        politician_id: '30000003',
        description: 'Clean rivers',
        date_announced: '2025-02-15',
        status: PromiseStatus.SILENT,
      },
      {
        politician_id: '40000004',
        description: 'Better schools',
        date_announced: '2025-01-05',
        status: PromiseStatus.NOT_STARTED,
      },
      {
        politician_id: '40000004',
        description: 'More hospitals',
        date_announced: '2025-04-01',
        status: PromiseStatus.IN_PROGRESS,
      },
      {
        politician_id: '50000005',
        description: 'Space program',
        date_announced: '2025-05-01',
        status: PromiseStatus.SILENT,
      },
      {
        politician_id: '50000005',
        description: 'Digital ID',
        date_announced: '2025-01-15',
        status: PromiseStatus.NOT_STARTED,
      },
    ];

    for (const pr of promises) {
      const createdPromise = await this.promisesService.create(pr);

      if (pr.status === PromiseStatus.IN_PROGRESS) {
        await this.promisesService.addUpdate(createdPromise.id, {
          update_date: '2025-06-01',
          description: 'Phase 1 completed. Starting Phase 2.',
        });
        await this.promisesService.addUpdate(createdPromise.id, {
          update_date: '2025-07-15',
          description: 'Budget approved for Phase 2.',
        });
      }
    }

    return { message: 'Seeding complete' };
  }
}
