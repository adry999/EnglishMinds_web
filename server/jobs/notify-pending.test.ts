import { beforeEach, describe, expect, it } from 'vitest';
import { FakeDispatcher, FakeLeadRepository, RecordingLogger, aLeadCreatedAt, fixedClock } from '@test-support/lead-fakes';
import { MAX_TOTAL_NOTIFY_ATTEMPTS, notifyPending } from './notify-pending';

const NOW = '2026-10-11T12:00:00.000Z';
let repository: FakeLeadRepository;
let dispatcher: FakeDispatcher;
let logger: RecordingLogger;

beforeEach(() => {
  repository = new FakeLeadRepository();
  dispatcher = new FakeDispatcher();
  logger = new RecordingLogger();
});

const run = () => notifyPending({ repository, dispatcher, clock: fixedClock(NOW), logger });

async function claimAttempts(count: number): Promise<void> {
  for (let attempt = 0; attempt < count; attempt += 1) await repository.claimNotifyAttempt(1, attempt);
}

describe('notifyPending', () => {
  it('re-sends unnotified leads older than 5 minutes and marks them notified', async () => {
    await repository.save(aLeadCreatedAt('2026-10-11T11:50:00.000Z'));
    await expect(run()).resolves.toEqual({ found: 1, delivered: 1 });
    expect(dispatcher.sent).toHaveLength(1);
    expect(repository.notificationBySavedIndex[0]).toEqual({ notifiedAt: new Date(NOW), attempts: 1 });
    await expect(run()).resolves.toEqual({ found: 0, delivered: 0 });
  });

  it('leaves leads younger than 5 minutes to the first attempt', async () => {
    await repository.save(aLeadCreatedAt('2026-10-11T11:56:00.000Z'));
    await expect(run()).resolves.toEqual({ found: 0, delivered: 0 });
  });

  it('gives up after a week', async () => {
    await repository.save(aLeadCreatedAt('2026-10-04T11:59:00.000Z'));
    await expect(run()).resolves.toEqual({ found: 0, delivered: 0 });
    await repository.save(aLeadCreatedAt('2026-10-04T12:01:00.000Z'));
    await expect(run()).resolves.toEqual({ found: 1, delivered: 1 });
  });

  it('keeps retrying through a full day of failures', async () => {
    dispatcher.delivered = false;
    await repository.save(aLeadCreatedAt('2026-10-11T11:00:00.000Z'));
    for (let attempt = 0; attempt < 144; attempt += 1) await run();
    dispatcher.delivered = true;
    await expect(run()).resolves.toEqual({ found: 1, delivered: 1 });
  });

  it('fits the attempt cap in the TINYINT UNSIGNED column', () => {
    expect(MAX_TOTAL_NOTIFY_ATTEMPTS).toBeLessThanOrEqual(255);
  });

  it('stops at the attempt cap, counting the first one', async () => {
    dispatcher.delivered = false;
    await repository.save(aLeadCreatedAt('2026-10-11T11:00:00.000Z'));
    await claimAttempts(MAX_TOTAL_NOTIFY_ATTEMPTS - 2);
    await expect(run()).resolves.toEqual({ found: 1, delivered: 0 });
    await expect(run()).resolves.toEqual({ found: 1, delivered: 0 });
    await expect(run()).resolves.toEqual({ found: 0, delivered: 0 });
    expect(repository.notificationBySavedIndex[0]?.attempts).toBe(MAX_TOTAL_NOTIFY_ATTEMPTS);
    expect(dispatcher.sent).toHaveLength(2);
  });

  it('skips leads that were already notified', async () => {
    await repository.save(aLeadCreatedAt('2026-10-11T11:00:00.000Z'));
    await repository.claimNotifyAttempt(1, 0);
    await repository.markNotified(1, new Date(NOW));
    await expect(run()).resolves.toEqual({ found: 0, delivered: 0 });
  });

  it('does not log anything when there is nothing to retry', async () => {
    await expect(run()).resolves.toEqual({ found: 0, delivered: 0 });
    expect(logger.entries).toEqual([]);
  });

  it('skips a lead another run has already claimed', async () => {
    await repository.save(aLeadCreatedAt('2026-10-11T11:00:00.000Z'));
    const claim = repository.claimNotifyAttempt.bind(repository);
    repository.claimNotifyAttempt = async (id) => claim(id, 99);
    await expect(run()).resolves.toEqual({ found: 1, delivered: 0 });
    expect(dispatcher.sent).toHaveLength(0);
  });

  it('logs an error with the lead id only when the last attempt fails', async () => {
    dispatcher.delivered = false;
    await repository.save(aLeadCreatedAt('2026-10-11T11:00:00.000Z'));
    await claimAttempts(MAX_TOTAL_NOTIFY_ATTEMPTS - 1);
    await run();
    expect(logger.entries).toContainEqual({ level: 'error', message: '[notify] lead gave up after the last attempt, call the parent', context: { leadId: 1, attempts: MAX_TOTAL_NOTIFY_ATTEMPTS } });
  });

  it('logs counts only', async () => {
    await repository.save(aLeadCreatedAt('2026-10-11T11:00:00.000Z'));
    await run();
    expect(logger.entries).toEqual([{ level: 'info', message: '[notify] pending leads retried', context: { found: 1, delivered: 1 } }]);
  });
});
