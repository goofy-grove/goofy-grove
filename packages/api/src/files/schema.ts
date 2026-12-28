import z from 'zod';

export const FileUploadResponseSchema = z.object({
  uid: z.string(),
});
