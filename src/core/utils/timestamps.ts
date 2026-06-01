export const generateTimestamps = () => {
  const now = new Date().toISOString();
  return {
    createdAt: now,
    updatedAt: now,
  };
};
