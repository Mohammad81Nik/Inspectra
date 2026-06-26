import z from 'zod';

const hostInstanceSchema = z.object({
  id: z.string().optional(),
  tag: z.string(),
  text: z.string().optional(),
  attributes: z.record(z.string(), z.string()),
  get children() {
    return z.array(hostInstanceSchema).optional();
  },
});

const createSnapshotSchema = z.object({
  hostInstance: hostInstanceSchema,
});

type HostInstanceDto = z.infer<typeof hostInstanceSchema>;

type CreateSnapshotDto = z.infer<typeof hostInstanceSchema>;

export { hostInstanceSchema, createSnapshotSchema };

export type { HostInstanceDto, CreateSnapshotDto };
