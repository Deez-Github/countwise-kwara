const isPlaceholder = (value: string): boolean =>
  /^(your_|set_|change_me|changeme|replace_me)/i.test(value);

export const getConfiguredJwtSecret = (): string | null => {
  const secret = process.env.JWT_SECRET;
  if (!secret || secret.length < 32 || isPlaceholder(secret)) {
    return null;
  }
  return secret;
};

