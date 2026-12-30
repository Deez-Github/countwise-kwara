import bcrypt from 'bcryptjs';
import { PrismaClient } from '@prisma/client';

export const authenticateCredentials = async (
  prisma: Pick<PrismaClient, 'user'>,
  email: string,
  password: string
) => {
  const user = await prisma.user.findUnique({
    where: { email: email.trim().toLowerCase() }
  });
  if (!user || !(await bcrypt.compare(password, user.password))) {
    return null;
  }
  return user;
};
